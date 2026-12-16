import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"

const pnpmDir = path.resolve("node_modules/.pnpm")
const threeEntry = fs
  .readdirSync(pnpmDir)
  .find((dir) => dir.startsWith("three@"))

if (!threeEntry) {
  throw new Error("Package three tidak ditemukan di node_modules/.pnpm")
}

const threeRoot = path.join(pnpmDir, threeEntry, "node_modules/three")
const THREE = await import(
  pathToFileURL(path.join(threeRoot, "build/three.module.js")).href
)
const { GLTFExporter } = await import(
  pathToFileURL(
    path.join(threeRoot, "examples/jsm/exporters/GLTFExporter.js")
  ).href
)

if (typeof globalThis.FileReader === "undefined") {
  globalThis.FileReader = class NodeFileReader {
    result = null
    onloadend = null
    onerror = null
    readAsArrayBuffer(blob) {
      blob
        .arrayBuffer()
        .then((ab) => {
          this.result = ab
          if (this.onloadend) this.onloadend()
        })
        .catch((err) => {
          if (this.onerror) this.onerror(err)
        })
    }
  }
}

function makeMat(opts) {
  return new THREE.MeshStandardMaterial(opts)
}

function addBox(
  parent,
  w,
  h,
  d,
  mat,
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)
  mesh.position.set(x, y, z)
  if (rx || ry || rz) mesh.rotation.set(rx, ry, rz)
  parent.add(mesh)
  return mesh
}

function addCyl(
  parent,
  rt,
  rb,
  h,
  seg,
  mat,
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0
) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat)
  mesh.position.set(x, y, z)
  if (rx || ry || rz) mesh.rotation.set(rx, ry, rz)
  parent.add(mesh)
  return mesh
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape()
  const hw = w / 2
  const hh = h / 2
  const cr = Math.min(r, hw, hh)
  s.moveTo(-hw + cr, -hh)
  s.lineTo(hw - cr, -hh)
  s.quadraticCurveTo(hw, -hh, hw, -hh + cr)
  s.lineTo(hw, hh - cr)
  s.quadraticCurveTo(hw, hh, hw - cr, hh)
  s.lineTo(-hw + cr, hh)
  s.quadraticCurveTo(-hw, hh, -hw, hh - cr)
  s.lineTo(-hw, -hh + cr)
  s.quadraticCurveTo(-hw, -hh, -hw + cr, -hh)
  return s
}

function addRoundedExtrude(
  parent,
  w,
  h,
  depth,
  radius,
  bevel,
  mat,
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0
) {
  const shape = roundedRectShape(w, h, radius)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.008, depth - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 6,
  })
  geo.center()
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(x, y, z)
  if (rx || ry || rz) mesh.rotation.set(rx, ry, rz)
  parent.add(mesh)
  return mesh
}

/**
 * Kurva U terbuka (mengikuti 3 sisi luar pelat beton lalu berhenti rapi di kanstin jalur tengah)
 * Persis seperti saluran LED biru kobalt pada gambar referensi.
 */
function buildOpenUChannelCurve(side, innerX, outerX, halfZ, cornerR) {
  const r = cornerR
  const pts = []
  const s = side // -1 untuk sisi kiri, +1 untuk sisi kanan
  const arcSteps = 7

  // Mulai dari kanstin belakang (-halfZ)
  pts.push(new THREE.Vector3(s * innerX, 0, -halfZ))
  pts.push(new THREE.Vector3(s * (outerX - r), 0, -halfZ))

  // Sudut melengkung luar belakang
  const cxBack = s * (outerX - r)
  const czBack = -halfZ + r
  for (let i = 1; i <= arcSteps; i++) {
    const t = i / arcSteps
    const angle =
      s > 0
        ? -Math.PI / 2 + (Math.PI / 2) * t
        : -Math.PI / 2 - (Math.PI / 2) * t
    pts.push(
      new THREE.Vector3(cxBack + Math.cos(angle) * r, 0, czBack + Math.sin(angle) * r)
    )
  }

  // Sisi luar lurus ke depan
  pts.push(new THREE.Vector3(s * outerX, 0, halfZ - r))

  // Sudut melengkung luar depan
  const cxFront = s * (outerX - r)
  const czFront = halfZ - r
  for (let i = 1; i <= arcSteps; i++) {
    const t = i / arcSteps
    const angle =
      s > 0 ? 0 + (Math.PI / 2) * t : Math.PI - (Math.PI / 2) * t
    pts.push(
      new THREE.Vector3(cxFront + Math.cos(angle) * r, 0, czFront + Math.sin(angle) * r)
    )
  }

  // Kembali lurus ke kanstin depan (+halfZ)
  pts.push(new THREE.Vector3(s * innerX, 0, halfZ))

  return new THREE.CatmullRomCurve3(pts, false, "centripetal", 0.08)
}

/**
 * Permukaan beton ekspos arsitektural gelap dengan gradasi mottling halus multi-frekuensi
 */
function buildArchitecturalConcreteTop(w, d, y) {
  const geo = new THREE.PlaneGeometry(w, d, 36, 36)
  geo.rotateX(-Math.PI / 2)
  const pos = geo.attributes.position
  const colors = new Float32Array(pos.count * 3)

  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i)
    const pz = pos.getZ(i)
    const n1 = Math.sin(px * 2.7 + pz * 2.1) * Math.cos(px * 1.6 - pz * 3.3)
    const n2 = Math.sin(px * 6.9 - pz * 5.7) * 0.35
    const n3 = Math.cos(px * 11.4 + pz * 9.8) * 0.16
    // Sedikit lebih gelap di tepi luar seperti ambient occlusion beton
    const edgeDist = Math.max(Math.abs(px) / (w * 0.5), Math.abs(pz) / (d * 0.5))
    const edgeShade = 1 - Math.max(0, edgeDist - 0.72) * 0.45
    const baseShade = (0.108 + (n1 * 0.017 + n2 * 0.011 + n3 * 0.006)) * edgeShade
    colors[i * 3] = baseShade * 0.95
    colors[i * 3 + 1] = baseShade * 0.98
    colors[i * 3 + 2] = baseShade * 1.05
  }

  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3))
  const mat = makeMat({
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.08,
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.y = y
  return mesh
}

/**
 * Basis ubin beton arsitektural v3 (identik untuk Bus & Halte sesuai gambar referensi)
 */
function buildConcreteBaseV3() {
  const base = new THREE.Group()

  const slabSide = makeMat({
    color: 0x191d24,
    roughness: 0.88,
    metalness: 0.08,
  })
  const slabBottom = makeMat({
    color: 0x0e1116,
    roughness: 0.94,
    metalness: 0.06,
  })
  const asphalt = makeMat({
    color: 0x1e232b,
    roughness: 0.62,
    metalness: 0.12,
  })
  const curb = makeMat({
    color: 0x323946,
    roughness: 0.76,
    metalness: 0.12,
  })
  const grooveMat = makeMat({
    color: 0x0b0e13,
    roughness: 0.96,
    metalness: 0.04,
  })
  const ledHalo = makeMat({
    color: 0x3b82f6,
    emissive: 0x2563eb,
    emissiveIntensity: 1.8,
    transparent: true,
    opacity: 0.24,
    roughness: 0.4,
    depthWrite: false,
  })
  const ledGlow = makeMat({
    color: 0x60a5fa,
    emissive: 0x2563eb,
    emissiveIntensity: 3.6,
    roughness: 0.15,
    metalness: 0.1,
  })
  const ledCore = makeMat({
    color: 0xdbeafe,
    emissive: 0x93c5fd,
    emissiveIntensity: 2.8,
    roughness: 0.08,
  })

  // Blok beton utama bertepi chamfer tajam tapi rapi
  addRoundedExtrude(base, 4.38, 4.38, 0.34, 0.045, 0.016, slabSide, 0, -0.17, 0, Math.PI / 2, 0, 0)
  addBox(base, 4.28, 0.05, 4.28, slabBottom, 0, -0.355, 0)

  // Permukaan beton cor ekspos bermotif halus
  base.add(buildArchitecturalConcreteTop(4.32, 4.32, 0.002))

  // Jalur koridor tengah dengan kanstin ganda & alur pemandu
  addBox(base, 1.48, 0.016, 4.36, asphalt, 0, 0.005, 0)
  addBox(base, 0.078, 0.038, 4.36, curb, -0.78, 0.014, 0)
  addBox(base, 0.078, 0.038, 4.36, curb, 0.78, 0.014, 0)
  // Alur tipis tepi dalam jalur koridor
  addBox(base, 0.016, 0.01, 4.34, grooveMat, -0.72, 0.012, 0)
  addBox(base, 0.016, 0.01, 4.34, grooveMat, 0.72, 0.012, 0)
  addBox(base, 0.014, 0.008, 4.34, grooveMat, 0, 0.011, 0)

  // Satu nat sambungan ekspansi bersih melintang di tengah pelat (terlihat juga di tepi vertikal)
  for (const side of [-1, 1]) {
    addBox(base, 1.36, 0.009, 0.018, grooveMat, side * 1.49, 0.004, 0)
    addBox(base, 0.012, 0.34, 0.018, grooveMat, side * 2.192, -0.17, 0)
  }

  // Saluran LED biru kobalt berbentuk U terbuka di kedua sisi pelat (sesuai gambar referensi)
  for (const side of [-1, 1]) {
    const curve = buildOpenUChannelCurve(side, 0.87, 1.98, 1.97, 0.16)
    // Alur gelap tipis di bawah
    const grooveMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 84, 0.024, 6, false),
      grooveMat
    )
    grooveMesh.position.y = -0.012
    base.add(grooveMesh)

    // Pendaran cahaya biru lembut di permukaan beton sekitar LED
    const haloMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 84, 0.058, 6, false),
      ledHalo
    )
    haloMesh.scale.y = 0.14
    haloMesh.position.y = 0.006
    base.add(haloMesh)

    // Tabung neon biru kobalt utama + inti putih-biru menyala
    const glowMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 84, 0.021, 8, false),
      ledGlow
    )
    glowMesh.position.y = 0.014
    base.add(glowMesh)

    const coreMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 84, 0.01, 6, false),
      ledCore
    )
    coreMesh.position.y = 0.023
    base.add(coreMesh)
  }

  return base
}

/**
 * Roda bus transit detail (ban karet berprofil, velg cekung metalik, baut roda, hubcap)
 */
function addTransitWheel(parent, x, y, z, side, tireMat, rimMat, hubMat) {
  const wheel = new THREE.Group()
  wheel.position.set(x, y, z)

  // Ban utama + bahu ban miring
  addCyl(wheel, 0.168, 0.168, 0.11, 28, tireMat, 0, 0, 0, 0, 0, Math.PI / 2)
  addCyl(wheel, 0.148, 0.168, 0.014, 28, tireMat, side * 0.056, 0, 0, 0, 0, Math.PI / 2)
  addCyl(wheel, 0.168, 0.148, 0.014, 28, tireMat, -side * 0.056, 0, 0, 0, 0, Math.PI / 2)

  // Ring velg luar metalik + cekungan velg + hub tengah
  addCyl(wheel, 0.108, 0.108, 0.118, 22, rimMat, 0, 0, 0, 0, 0, Math.PI / 2)
  addCyl(wheel, 0.088, 0.088, 0.122, 20, hubMat, side * 0.004, 0, 0, 0, 0, Math.PI / 2)
  addCyl(wheel, 0.068, 0.068, 0.126, 18, rimMat, side * 0.008, 0, 0, 0, 0, Math.PI / 2)
  addCyl(wheel, 0.036, 0.036, 0.132, 14, hubMat, side * 0.012, 0, 0, 0, 0, Math.PI / 2)

  // 6 baut roda mini di sekeliling hub
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    addCyl(
      wheel,
      0.008,
      0.008,
      0.012,
      6,
      rimMat,
      side * 0.065,
      Math.cos(a) * 0.052,
      Math.sin(a) * 0.052,
      0,
      0,
      Math.PI / 2
    )
  }

  parent.add(wheel)
}

/**
 * Diorama 1 (v3): Koridor Armada — Bus BRT Gandeng Aerodinamis Berdetail Tinggi
 */
function buildArmadaDioramaV3() {
  const scene = new THREE.Scene()
  const root = new THREE.Group()
  scene.add(root)

  root.add(buildConcreteBaseV3())

  const bus = new THREE.Group()
  bus.position.set(0, 0.016, 0.04)
  root.add(bus)

  const bodyWhite = makeMat({
    color: 0xecf1f7,
    roughness: 0.26,
    metalness: 0.12,
  })
  const roofWhite = makeMat({
    color: 0xe2e8f0,
    roughness: 0.34,
    metalness: 0.1,
  })
  const bodyBlue = makeMat({
    color: 0x1d56c4,
    roughness: 0.25,
    metalness: 0.26,
  })
  const trimDark = makeMat({
    color: 0x12161f,
    roughness: 0.48,
    metalness: 0.34,
  })
  const chassisBlack = makeMat({
    color: 0x0a0d12,
    roughness: 0.85,
    metalness: 0.15,
  })
  const glassTint = makeMat({
    color: 0x0b1526,
    roughness: 0.06,
    metalness: 0.82,
    transparent: true,
    opacity: 0.8,
  })
  const windshieldGlass = makeMat({
    color: 0x0d1b30,
    roughness: 0.05,
    metalness: 0.78,
    transparent: true,
    opacity: 0.74,
  })
  const cabinFloor = makeMat({
    color: 0x2a313d,
    roughness: 0.85,
    metalness: 0.1,
  })
  const seatBlue = makeMat({
    color: 0x1e40af,
    roughness: 0.72,
    metalness: 0.08,
  })
  const stanchionMat = makeMat({
    color: 0xd1dae6,
    roughness: 0.24,
    metalness: 0.88,
  })
  const bellowsOuter = makeMat({
    color: 0x4b5565,
    roughness: 0.7,
    metalness: 0.16,
  })
  const bellowsInner = makeMat({
    color: 0x232934,
    roughness: 0.84,
    metalness: 0.12,
  })
  const tireMat = makeMat({
    color: 0x11141a,
    roughness: 0.88,
    metalness: 0.06,
  })
  const rimMat = makeMat({
    color: 0xd7e0ec,
    roughness: 0.2,
    metalness: 0.92,
  })
  const headlightMat = makeMat({
    color: 0xffffff,
    emissive: 0xe0f2fe,
    emissiveIntensity: 3.4,
    roughness: 0.08,
  })
  const markerOrange = makeMat({
    color: 0xfbbf24,
    emissive: 0xf59e0b,
    emissiveIntensity: 2.5,
    roughness: 0.2,
  })
  const taillightMat = makeMat({
    color: 0xfca5a5,
    emissive: 0xef4444,
    emissiveIntensity: 2.8,
    roughness: 0.2,
  })

  const busW = 0.92

  // ================= BAGIAN DEPAN BUS GANDENG =================
  const frontLen = 1.78
  const frontZ = 1.04
  const noseZ = frontZ + frontLen / 2 // +1.93

  // Sasis bawah gelap & lantai kabin
  addBox(bus, busW - 0.18, 0.14, frontLen - 0.16, chassisBlack, 0, 0.22, frontZ)
  addBox(bus, busW - 0.12, 0.04, frontLen - 0.12, cabinFloor, 0, 0.34, frontZ)

  // Panel rok bawah biru kobalt (terpotong rapi di area roda depan & tengah)
  // Segmen depan roda 1, segmen tengah antar roda, segmen belakang roda 2
  addRoundedExtrude(bus, busW, 0.22, 0.34, 0.06, 0.018, bodyBlue, 0, 0.25, 1.72)
  addRoundedExtrude(bus, busW, 0.22, 0.64, 0.05, 0.016, bodyBlue, 0, 0.25, 0.86)
  addRoundedExtrude(bus, busW, 0.22, 0.16, 0.04, 0.014, bodyBlue, 0, 0.25, 0.18)

  // Lengkung spakbor gelap & ruang roda dalam (roda depan z=1.37, tengah z=0.36)
  for (const wz of [1.37, 0.36]) {
    addBox(bus, busW - 0.08, 0.32, 0.42, chassisBlack, 0, 0.22, wz)
    for (const side of [-1, 1]) {
      const archGeo = new THREE.TorusGeometry(0.195, 0.022, 8, 18, Math.PI)
      const arch = new THREE.Mesh(archGeo, trimDark)
      arch.rotation.y = Math.PI / 2
      arch.position.set(side * (busW / 2 - 0.005), 0.165, wz)
      bus.add(arch)
    }
  }

  // Sabuk tengah putih bersih di atas rok biru
  addRoundedExtrude(bus, busW + 0.006, 0.145, frontLen - 0.04, 0.06, 0.018, bodyWhite, 0, 0.42, frontZ - 0.01)

  // Interior kabin depan yang terlihat di balik kaca: dasbor, setir, kursi, tiang pegangan
  addBox(bus, busW - 0.18, 0.16, 0.24, trimDark, 0, 0.48, noseZ - 0.22)
  addCyl(bus, 0.07, 0.07, 0.018, 14, trimDark, 0.2, 0.62, noseZ - 0.3, 0.55, 0, 0)
  addBox(bus, 0.18, 0.28, 0.16, seatBlue, 0.2, 0.52, noseZ - 0.48)
  for (let i = 0; i < 4; i++) {
    const sz = frontZ - 0.54 + i * 0.31
    addBox(bus, 0.17, 0.22, 0.13, seatBlue, -0.26, 0.51, sz)
    addBox(bus, 0.17, 0.22, 0.13, seatBlue, 0.26, 0.51, sz)
    // Tiang pegangan stainless di dalam kabin
    addCyl(bus, 0.008, 0.008, 0.56, 6, stanchionMat, -0.15, 0.65, sz)
    addCyl(bus, 0.008, 0.008, 0.56, 6, stanchionMat, 0.15, 0.65, sz)
  }

  // Sabuk kaca samping panoramik gelap menyatu
  for (const side of [-1, 1]) {
    const gx = side * (busW / 2 - 0.012)
    addBox(bus, 0.022, 0.42, frontLen - 0.14, glassTint, gx, 0.7, frontZ - 0.03)
    // Bingkai atas & bawah jendela
    addBox(bus, 0.028, 0.024, frontLen - 0.12, trimDark, gx, 0.495, frontZ - 0.03)
    addBox(bus, 0.028, 0.026, frontLen - 0.12, trimDark, gx, 0.905, frontZ - 0.03)
    // 4 bay pilar kaca tipis
    for (const pz of [frontZ - 0.64, frontZ - 0.28, frontZ + 0.08, frontZ + 0.44, frontZ + 0.76]) {
      addBox(bus, 0.03, 0.42, 0.034, trimDark, gx, 0.7, pz)
    }
  }

  // Lis bahu biru kobalt di atas jendela (ciri khas gambar referensi)
  addRoundedExtrude(bus, busW + 0.008, 0.068, frontLen - 0.08, 0.045, 0.012, bodyBlue, 0, 0.94, frontZ - 0.03)

  // Atap putih melengkung aerodinamis + fairing depan + pod AC besar
  addRoundedExtrude(bus, busW - 0.01, 0.145, frontLen - 0.06, 0.095, 0.032, roofWhite, 0, 1.02, frontZ - 0.03)
  // Fairing depan melengkung di atas kaca depan
  addRoundedExtrude(bus, busW - 0.14, 0.065, 0.34, 0.07, 0.022, bodyWhite, 0, 1.1, frontZ + 0.54)
  // Pod AC atap utama besar ber-bevel halus + kisi ventilasi samping
  addRoundedExtrude(bus, 0.66, 0.095, 0.88, 0.085, 0.026, bodyWhite, 0, 1.125, frontZ - 0.18)
  for (const side of [-1, 1]) {
    addBox(bus, 0.014, 0.032, 0.58, trimDark, side * 0.33, 1.12, frontZ - 0.18)
  }

  // ================= WAJAH DEPAN AERODINAMIS (+Z) =================
  // Kaca depan panoramik miring halus
  addBox(bus, busW - 0.1, 0.48, 0.026, windshieldGlass, 0, 0.73, noseZ - 0.06, -0.11, 0, 0)
  // Pilar A kiri-kanan miring mengikuti kaca depan
  for (const side of [-1, 1]) {
    addBox(bus, 0.045, 0.5, 0.055, trimDark, side * (busW / 2 - 0.028), 0.73, noseZ - 0.06, -0.11, 0, 0)
  }
  // Alis atas kaca depan putih melengkung + 3 lampu penanda oranye
  addRoundedExtrude(bus, busW - 0.04, 0.09, 0.14, 0.04, 0.02, bodyWhite, 0, 0.99, noseZ - 0.07)
  for (const mx of [-0.11, 0, 0.11]) {
    addBox(bus, 0.034, 0.016, 0.018, markerOrange, mx, 1.032, noseZ - 0.02)
  }
  // Dua wiper kaca depan
  addBox(bus, 0.28, 0.015, 0.018, trimDark, -0.14, 0.53, noseZ - 0.015, 0, 0, 0.14)
  addBox(bus, 0.28, 0.015, 0.018, trimDark, 0.14, 0.53, noseZ - 0.015, 0, 0, -0.14)

  // Panel hidung biru -> bumper putih ber-bevel -> chin spoiler gelap
  addRoundedExtrude(bus, busW - 0.04, 0.12, 0.09, 0.045, 0.018, bodyBlue, 0, 0.43, noseZ - 0.01)
  addRoundedExtrude(bus, busW - 0.01, 0.16, 0.11, 0.055, 0.022, bodyWhite, 0, 0.28, noseZ + 0.01)
  addRoundedExtrude(bus, busW - 0.04, 0.075, 0.1, 0.03, 0.014, trimDark, 0, 0.165, noseZ + 0.008)
  // Lampu depan LED trapesium miring di sudut bumper putih
  addBox(bus, 0.16, 0.044, 0.032, headlightMat, -0.31, 0.29, noseZ + 0.052, 0, 0.16, 0.1)
  addBox(bus, 0.16, 0.044, 0.032, headlightMat, 0.31, 0.29, noseZ + 0.052, 0, -0.16, -0.1)
  // Gril udara tipis tengah
  addBox(bus, 0.36, 0.028, 0.025, trimDark, 0, 0.235, noseZ + 0.056)

  // Spion samping modern (tangkai melengkung panjang di sisi kiri/kanan)
  for (const side of [-1, 1]) {
    const armLen = side < 0 ? 0.14 : 0.11
    addBox(bus, armLen, 0.02, 0.022, trimDark, side * (busW / 2 + armLen / 2 - 0.01), 0.91, noseZ - 0.08)
    addBox(bus, 0.022, 0.09, 0.022, trimDark, side * (busW / 2 + armLen - 0.01), 0.87, noseZ - 0.05, 0.25, 0, 0)
    addRoundedExtrude(
      bus,
      0.034,
      0.165,
      0.068,
      0.015,
      0.008,
      trimDark,
      side * (busW / 2 + armLen),
      0.79,
      noseZ - 0.02
    )
  }

  // ================= SAMBUNGAN AKORDEON (12 LIPATAN RAPAT) =================
  for (let i = 0; i < 12; i++) {
    const bz = -0.19 + i * 0.032
    const isOuter = i % 2 === 0
    const scale = isOuter ? 0.97 : 0.91
    addRoundedExtrude(
      bus,
      busW * scale,
      0.88 * scale,
      0.026,
      0.085,
      0.006,
      isOuter ? bellowsOuter : bellowsInner,
      0,
      0.62,
      bz
    )
  }

  // ================= BAGIAN BELAKANG BUS GANDENG =================
  const rearLen = 1.48
  const rearZ = -0.94
  const tailZ = rearZ - rearLen / 2 // -1.68

  addBox(bus, busW - 0.18, 0.14, rearLen - 0.16, chassisBlack, 0, 0.22, rearZ)
  addBox(bus, busW - 0.12, 0.04, rearLen - 0.12, cabinFloor, 0, 0.34, rearZ)

  // Rok biru bawah belakang terpotong di ruang roda belakang (z = -1.14)
  addRoundedExtrude(bus, busW, 0.22, 0.66, 0.05, 0.016, bodyBlue, 0, 0.25, -0.58)
  addRoundedExtrude(bus, busW, 0.22, 0.3, 0.05, 0.016, bodyBlue, 0, 0.25, -1.52)

  // Ruang roda belakang + spakbor gelap
  addBox(bus, busW - 0.08, 0.32, 0.42, chassisBlack, 0, 0.22, -1.14)
  for (const side of [-1, 1]) {
    const archGeo = new THREE.TorusGeometry(0.195, 0.022, 8, 18, Math.PI)
    const arch = new THREE.Mesh(archGeo, trimDark)
    arch.rotation.y = Math.PI / 2
    arch.position.set(side * (busW / 2 - 0.005), 0.165, -1.14)
    bus.add(arch)
  }

  // Sabuk putih belakang + aksen miring naik di pojok ekor
  addRoundedExtrude(bus, busW + 0.006, 0.145, rearLen - 0.02, 0.06, 0.018, bodyWhite, 0, 0.42, rearZ)
  // Pilar belakang putih-biru naik diagonal seperti pada gambar PNG
  addRoundedExtrude(bus, busW + 0.008, 0.28, 0.24, 0.04, 0.012, bodyWhite, 0, 0.56, tailZ + 0.12)
  addRoundedExtrude(bus, busW + 0.01, 0.24, 0.18, 0.04, 0.012, bodyBlue, 0, 0.84, tailZ + 0.09)

  // Interior kursi bagian belakang
  for (let i = 0; i < 3; i++) {
    const sz = rearZ - 0.34 + i * 0.34
    addBox(bus, 0.17, 0.22, 0.13, seatBlue, -0.26, 0.51, sz)
    addBox(bus, 0.17, 0.22, 0.13, seatBlue, 0.26, 0.51, sz)
  }

  // Kaca samping belakang (3 bay)
  for (const side of [-1, 1]) {
    const gx = side * (busW / 2 - 0.012)
    addBox(bus, 0.022, 0.42, rearLen - 0.22, glassTint, gx, 0.7, rearZ + 0.08)
    addBox(bus, 0.028, 0.024, rearLen - 0.2, trimDark, gx, 0.495, rearZ + 0.08)
    addBox(bus, 0.028, 0.026, rearLen - 0.2, trimDark, gx, 0.905, rearZ + 0.08)
    for (const pz of [rearZ - 0.36, rearZ + 0.04, rearZ + 0.44]) {
      addBox(bus, 0.03, 0.42, 0.034, trimDark, gx, 0.7, pz)
    }
  }

  // Bahu biru + atap putih belakang + topi biru ekor
  addRoundedExtrude(bus, busW + 0.008, 0.068, rearLen - 0.04, 0.045, 0.012, bodyBlue, 0, 0.94, rearZ)
  addRoundedExtrude(bus, busW - 0.01, 0.145, rearLen - 0.08, 0.095, 0.032, roofWhite, 0, 1.02, rearZ + 0.04)
  addRoundedExtrude(bus, busW - 0.02, 0.13, 0.22, 0.08, 0.024, bodyBlue, 0, 1.01, tailZ + 0.11)
  // Pod AC belakang + kisi ventilasi
  addRoundedExtrude(bus, 0.62, 0.085, 0.68, 0.08, 0.022, bodyWhite, 0, 1.115, rearZ + 0.1)

  // Ekor belakang bus: kaca belakang kecil, kisi mesin, lampu rem LED merah
  addBox(bus, busW - 0.18, 0.3, 0.028, glassTint, 0, 0.76, tailZ - 0.005)
  addBox(bus, 0.17, 0.05, 0.03, taillightMat, -0.32, 0.34, tailZ - 0.012)
  addBox(bus, 0.17, 0.05, 0.03, taillightMat, 0.32, 0.34, tailZ - 0.012)
  addBox(bus, 0.48, 0.12, 0.026, trimDark, 0, 0.24, tailZ - 0.012)

  // ================= 3 POROS / 6 RODA DETAIL =================
  for (const wz of [1.37, 0.36, -1.14]) {
    for (const side of [-1, 1]) {
      const wx = side * (busW / 2 - 0.032)
      addTransitWheel(bus, wx, 0.168, wz, side, tireMat, rimMat, trimDark)
    }
  }

  return scene
}

// Pegangan tangan stainless steel melengkung rapi untuk jalur landai
function addRampHandrailV3(parent, x, zFront, zBack, yFront, yBack, mat) {
  const pts = [
    new THREE.Vector3(x, 0.02, zFront + 0.04),
    new THREE.Vector3(x, yFront - 0.04, zFront + 0.02),
    new THREE.Vector3(x, yFront, zFront - 0.02),
    new THREE.Vector3(x, (yFront + yBack) / 2, (zFront + zBack) / 2),
    new THREE.Vector3(x, yBack, zBack),
    new THREE.Vector3(x, yBack - 0.18, zBack),
  ]
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal", 0.12)
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.013, 8, false), mat)
  parent.add(mesh)
}

/**
 * Diorama 2 (v3): Koridor Halte — Halte Kaca-Baja Asimetris (Atap Padat + Skylight 4 Bay)
 * + Jalur Landai + 3 Gerbang Tiket + Menara Lift Kaca Detail
 */
function buildHalteDioramaV3() {
  const scene = new THREE.Scene()
  const root = new THREE.Group()
  scene.add(root)

  root.add(buildConcreteBaseV3())

  const station = new THREE.Group()
  station.position.set(0, 0.012, 0.04)
  root.add(station)

  const platformTop = makeMat({
    color: 0x626b78,
    roughness: 0.78,
    metalness: 0.1,
  })
  const platformTrim = makeMat({
    color: 0x353c47,
    roughness: 0.74,
    metalness: 0.16,
  })
  const tactileTile = makeMat({
    color: 0xa6b0be,
    roughness: 0.62,
    metalness: 0.12,
  })
  const steelDark = makeMat({
    color: 0x1c212a,
    roughness: 0.34,
    metalness: 0.74,
  })
  const roofDeckMat = makeMat({
    color: 0x2a313c,
    roughness: 0.42,
    metalness: 0.58,
  })
  const steelFrame = makeMat({
    color: 0x363f4e,
    roughness: 0.36,
    metalness: 0.7,
  })
  const chromeRail = makeMat({
    color: 0xdce4ee,
    roughness: 0.18,
    metalness: 0.92,
  })
  const turnstileBody = makeMat({
    color: 0xadb7c6,
    roughness: 0.28,
    metalness: 0.82,
  })
  const glassWall = makeMat({
    color: 0xbfdbfe,
    roughness: 0.06,
    metalness: 0.28,
    transparent: true,
    opacity: 0.22,
  })
  const skylightGlass = makeMat({
    color: 0xdbeafe,
    roughness: 0.06,
    metalness: 0.36,
    transparent: true,
    opacity: 0.34,
  })
  const warmLight = makeMat({
    color: 0xfffbeb,
    emissive: 0xfde68a,
    emissiveIntensity: 3.1,
    roughness: 0.15,
  })
  const greenLed = makeMat({
    color: 0x4ade80,
    emissive: 0x22c55e,
    emissiveIntensity: 2.6,
    roughness: 0.2,
  })
  const cobaltAccent = makeMat({
    color: 0x60a5fa,
    emissive: 0x2563eb,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  })
  const redLed = makeMat({
    color: 0xf87171,
    emissive: 0xef4444,
    emissiveIntensity: 2.2,
    roughness: 0.2,
  })

  // ================= PERON HALTE & UBIN TAKTIL =================
  addRoundedExtrude(station, 1.28, 0.16, 2.62, 0.025, 0.01, platformTrim, 0, 0.08, -0.36)
  addBox(station, 1.22, 0.014, 2.56, platformTop, 0, 0.162, -0.36)

  // Garis nat ubin lantai peron & jalur ubin pemandu taktil memanjang
  addBox(station, 0.11, 0.008, 2.1, tactileTile, 0.08, 0.171, -0.18)
  for (let i = 0; i < 14; i++) {
    addBox(station, 0.125, 0.01, 0.022, platformTrim, 0.08, 0.172, -1.16 + i * 0.15)
  }
  // Ubin taktil peringatan di tepi pintu peron kanan
  addBox(station, 0.08, 0.008, 1.76, tactileTile, 0.47, 0.171, -0.08)

  // ================= JALUR LANDAI TANPA TANGGA (+Z) =================
  const rampLen = 1.02
  const rampAngle = Math.atan2(0.16, rampLen)
  addBox(station, 1.04, 0.055, rampLen, platformTop, 0, 0.072, 1.42, rampAngle, 0, 0)
  // Dinding kanstin samping jalur landai
  addBox(station, 0.055, 0.11, rampLen + 0.04, platformTrim, -0.52, 0.055, 1.42, rampAngle * 0.45, 0, 0)
  addBox(station, 0.055, 0.11, rampLen + 0.04, platformTrim, 0.52, 0.055, 1.42, rampAngle * 0.45, 0, 0)
  // Ubin taktil peringatan di pangkal bawah ramp
  addBox(station, 1.0, 0.016, 0.18, tactileTile, 0, 0.012, 1.94)
  for (let r = 0; r < 3; r++) {
    addBox(station, 0.96, 0.018, 0.016, platformTrim, 0, 0.013, 1.88 + r * 0.055)
  }

  // Pegangan tangan stainless steel ganda dengan 3 tiang + flensa dasar
  for (const side of [-1, 1]) {
    const rx = side * 0.46
    addRampHandrailV3(station, rx, 1.88, 0.94, 0.34, 0.5, chromeRail)
    addRampHandrailV3(station, rx, 1.86, 0.94, 0.21, 0.37, chromeRail)
    for (const [pz, py, ph] of [
      [1.86, 0.18, 0.34],
      [1.41, 0.25, 0.38],
      [0.98, 0.32, 0.38],
    ]) {
      addCyl(station, 0.013, 0.013, ph, 10, chromeRail, rx, py, pz)
      addCyl(station, 0.028, 0.028, 0.014, 10, steelFrame, rx, py - ph / 2 + 0.008, pz)
    }
  }

  // ================= 3 GERBANG TIKET (TURNSTILES) DETAIL =================
  for (const tx of [-0.32, 0, 0.32]) {
    // Badan kabinet aluminium miring
    addRoundedExtrude(station, 0.1, 0.34, 0.32, 0.022, 0.008, turnstileBody, tx, 0.33, 0.74)
    // Top plate gelap + reader kartu + indikator LED hijau
    addBox(station, 0.092, 0.02, 0.3, steelDark, tx, 0.506, 0.74)
    addBox(station, 0.052, 0.014, 0.06, cobaltAccent, tx, 0.518, 0.83)
    addBox(station, 0.044, 0.024, 0.016, greenLed, tx, 0.39, 0.902)
    // Daun pintu flap kaca otomatis
    if (tx !== 0.32) {
      addBox(station, 0.15, 0.22, 0.012, glassWall, tx + 0.16, 0.35, 0.74)
    }
  }

  // ================= RANGKA SHELTER KACA-BAJA 4 BAY =================
  const bayPillars = [-0.94, -0.48, -0.02, 0.44, 0.88]
  for (const pz of bayPillars) {
    for (const side of [-1, 1]) {
      // Kolom profil H/persegi baja anodized gelap
      addBox(station, 0.066, 1.06, 0.066, steelDark, side * 0.58, 0.69, pz)
    }
  }

  // Dinding kaca & pintu peron (PSD) kiri & kanan
  for (const side of [-1, 1]) {
    const gx = side * 0.58
    addBox(station, 0.016, 0.98, 1.78, glassWall, gx, 0.67, -0.03)
    // Rel header pintu atas & kusen bawah
    addBox(station, 0.068, 0.072, 1.88, steelDark, gx, 1.18, -0.03)
    addBox(station, 0.06, 0.036, 1.86, steelFrame, gx, 0.18, -0.03)
    // Kusen vertikal tipis pembagi daun pintu geser di tiap bay
    for (const midZ of [-0.71, -0.25, 0.21, 0.66]) {
      addBox(station, 0.026, 0.96, 0.022, steelFrame, gx, 0.67, midZ)
    }
  }

  // Bangku penumpang stainless bersirip (slatted bench) di dalam sisi kiri halte
  for (const bz of [-0.62, -0.14, 0.34]) {
    addBox(station, 0.18, 0.14, 0.036, steelDark, -0.36, 0.24, bz)
  }
  for (let s = 0; s < 4; s++) {
    addBox(station, 0.034, 0.016, 1.18, chromeRail, -0.43 + s * 0.048, 0.32, -0.14)
  }

  // ================= KANOPI ATAP ASIMETRIS (PADAT + SKYLIGHT KACA 4 BAY) =================
  // Persis gambar referensi: sisi kiri (-X) panel atap baja solid matte, sisi kanan (+X) skylight kaca 4 bay!
  const canopyZ = 0.08
  const canopyLen = 2.26
  const canopyY = 1.24

  // Panel atap solid matte sebelah kiri (menjorok rapi sampai atas ramp depan)
  addRoundedExtrude(station, 0.78, 0.088, canopyLen, 0.018, 0.008, roofDeckMat, -0.38, canopyY, canopyZ)
  // Overhang depan solid menyambung penuh di atas turnstile
  addRoundedExtrude(station, 1.54, 0.088, 0.42, 0.018, 0.008, roofDeckMat, 0, canopyY, canopyZ + canopyLen / 2 - 0.21)
  // Bingkai fascia luar keliling gelap
  addBox(station, 1.56, 0.092, 0.055, steelDark, 0, canopyY, canopyZ + canopyLen / 2 - 0.025)
  addBox(station, 1.56, 0.092, 0.06, steelDark, 0, canopyY, canopyZ - canopyLen / 2 + 0.03)
  addBox(station, 0.06, 0.092, canopyLen, steelDark, -0.75, canopyY, canopyZ)
  addBox(station, 0.06, 0.092, canopyLen, steelDark, 0.75, canopyY, canopyZ)
  // Balok tengah pembatas atap padat & skylight kaca
  addBox(station, 0.062, 0.09, canopyLen, steelDark, 0.02, canopyY, canopyZ)

  // Garis nat sambungan panel atap padat kiri
  for (const sz of [-0.52, 0.06, 0.64]) {
    addBox(station, 0.74, 0.012, 0.016, steelDark, -0.38, canopyY + 0.044, sz)
  }

  // Kaca skylight besar di belahan kanan (+X) dengan 4 bay rangka baja melintang
  addBox(station, 0.7, 0.024, canopyLen - 0.46, skylightGlass, 0.38, canopyY + 0.012, canopyZ - 0.18)
  for (const rz of [-0.94, -0.48, -0.02, 0.44, 0.82]) {
    addBox(station, 0.74, 0.056, 0.04, steelDark, 0.38, canopyY, rz)
  }

  // Strip lampu plafon linear hangat di balik balok tengah (terlihat berkilau lewat skylight!)
  addBox(station, 0.044, 0.022, 1.72, warmLight, 0.08, canopyY - 0.05, -0.04)
  addBox(station, 0.036, 0.018, 1.62, warmLight, -0.32, canopyY - 0.05, -0.04)

  // ================= MENARA LIFT PENUMPANG KACA (BELAKANG -Z) =================
  const liftZ = -1.34
  const liftW = 0.84
  const liftD = 0.78
  const liftH = 1.74

  // 4 kolom sudut baja gelap menara lift
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(
        station,
        0.064,
        liftH,
        0.064,
        steelDark,
        sx * (liftW / 2 - 0.032),
        0.16 + liftH / 2,
        liftZ + sz * (liftD / 2 - 0.032)
      )
    }
  }
  // Rangka balok horizontal bawah, tengah, atas + rangka atap kaca menara lift
  for (const ly of [0.19, 1.02, 1.88]) {
    addBox(station, liftW, 0.056, 0.056, steelDark, 0, ly, liftZ - liftD / 2 + 0.028)
    addBox(station, liftW, 0.056, 0.056, steelDark, 0, ly, liftZ + liftD / 2 - 0.028)
    addBox(station, 0.056, 0.056, liftD, steelDark, -liftW / 2 + 0.028, ly, liftZ)
    addBox(station, 0.056, 0.056, liftD, steelDark, liftW / 2 - 0.028, ly, liftZ)
  }
  // Pembagi kaca tengah vertikal di sisi luar lift
  addBox(station, 0.024, liftH - 0.08, 0.024, steelFrame, -liftW / 2 + 0.022, 0.16 + liftH / 2, liftZ)
  addBox(station, 0.024, liftH - 0.08, 0.024, steelFrame, liftW / 2 - 0.022, 0.16 + liftH / 2, liftZ)

  // Atap & 4 dinding kaca transparan menara lift
  addBox(station, liftW - 0.08, 0.026, liftD - 0.08, skylightGlass, 0, 1.89, liftZ)
  addBox(station, liftW - 0.08, liftH - 0.08, 0.016, glassWall, 0, 0.16 + liftH / 2, liftZ - liftD / 2 + 0.02)
  addBox(station, 0.016, liftH - 0.08, liftD - 0.08, glassWall, -liftW / 2 + 0.02, 0.16 + liftH / 2, liftZ)
  addBox(station, 0.016, liftH - 0.08, liftD - 0.08, glassWall, liftW / 2 - 0.02, 0.16 + liftH / 2, liftZ)

  // Rel pemandu lift vertikal di dinding belakang shaft (terlihat dari luar)
  addBox(station, 0.032, liftH - 0.14, 0.032, steelFrame, -0.18, 0.16 + liftH / 2, liftZ - liftD / 2 + 0.07)
  addBox(station, 0.032, liftH - 0.14, 0.032, steelFrame, 0.18, 0.16 + liftH / 2, liftZ - liftD / 2 + 0.07)

  // Kabin lift kaca-stainless di lantai peron + pintu geser + aksen biru halus + tombol panggil
  addBox(station, 0.48, 0.82, 0.036, chromeRail, -0.02, 0.58, liftZ + liftD / 2 - 0.03)
  addBox(station, 0.018, 0.82, 0.044, steelDark, -0.02, 0.58, liftZ + liftD / 2 - 0.028)
  // Panel tombol panggil lift merah/putih di kusen kanan
  addBox(station, 0.06, 0.16, 0.024, steelDark, 0.29, 0.58, liftZ + liftD / 2 - 0.01)
  addBox(station, 0.02, 0.02, 0.028, redLed, 0.29, 0.62, liftZ + liftD / 2 - 0.008)
  addBox(station, 0.02, 0.02, 0.028, cobaltAccent, 0.29, 0.55, liftZ + liftD / 2 - 0.008)
  // Lantai, atap & lampu hangat kabin lift + rel pegangan biru lembut di dalam kabin
  addBox(station, 0.54, 0.04, 0.5, steelFrame, 0, 0.19, liftZ - 0.02)
  addBox(station, 0.54, 0.045, 0.5, steelDark, 0, 0.99, liftZ - 0.02)
  addBox(station, 0.4, 0.024, 0.36, warmLight, 0, 0.955, liftZ - 0.02)
  addBox(station, 0.48, 0.022, 0.022, cobaltAccent, 0, 0.5, liftZ - 0.24)

  return scene
}

function exportGlb(scene, outPath) {
  const exporter = new GLTFExporter()
  return new Promise((resolve, reject) => {
    exporter.parse(
      scene,
      (result) => {
        const buffer = Buffer.from(result)
        fs.mkdirSync(path.dirname(outPath), { recursive: true })
        fs.writeFileSync(outPath, buffer)
        resolve(buffer.length)
      },
      (error) => reject(error),
      { binary: true }
    )
  })
}

const armadaPath = path.resolve("public/projects/miniature-armada-v3.glb")
const haltePath = path.resolve("public/projects/miniature-halte-v3.glb")

const armadaBytes = await exportGlb(buildArmadaDioramaV3(), armadaPath)
const halteBytes = await exportGlb(buildHalteDioramaV3(), haltePath)

console.log(`Generated v3 ${armadaPath} (${(armadaBytes / 1024).toFixed(1)} KB)`)
console.log(`Generated v3 ${haltePath} (${(halteBytes / 1024).toFixed(1)} KB)`)
