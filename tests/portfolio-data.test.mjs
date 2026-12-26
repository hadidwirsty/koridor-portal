import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

import {
  ARMADA_FIXTURE_POINTS,
  CONTACT,
  EVIDENCE_FACTS,
  getProjectBySlug,
  getRepoUrl,
  getSiteUrl,
  HALTE_FIXTURE_TIMELINE,
  HERO_PHASES,
  PIPELINE_STEPS,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_REPOS,
} from "../lib/portfolio-data.ts"

const ROOT_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
)

function readRepoFile(relPath) {
  return fs.readFileSync(path.join(ROOT_DIR, relPath), "utf8")
}

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000
  const toRad = (deg) => (deg * Math.PI) / 180
  const p1 = toRad(lat1)
  const p2 = toRad(lat2)
  const dp = toRad(lat2 - lat1)
  const dl = toRad(lon2 - lon1)
  const a =
    Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(a))
}

test("Armada fixture points use 2026-12-01 08:00:00 WIB (+3s) and cross 75 m radius", () => {
  assert.equal(ARMADA_FIXTURE_POINTS.length, 5)
  assert.deepEqual(
    ARMADA_FIXTURE_POINTS.map((p) => p.unix),
    [1796086800, 1796086803, 1796086806, 1796086809, 1796086812]
  )
  assert.deepEqual(
    ARMADA_FIXTURE_POINTS.map((p) => p.timeWib),
    [
      "08.00.00 WIB",
      "08.00.03 WIB",
      "08.00.06 WIB",
      "08.00.09 WIB",
      "08.00.12 WIB",
    ]
  )
  assert.deepEqual(
    ARMADA_FIXTURE_POINTS.map((p) => p.inSampleRange),
    [false, true, true, true, false]
  )

  const distances = ARMADA_FIXTURE_POINTS.map((p) =>
    haversineMeters(-6.984, 110.409, Number(p.latitude), Number(p.longitude))
  )
  assert.ok(
    distances[0] > 75 && distances[1] > 75,
    `first two points should be outside 75 m, got ${distances.slice(0, 2)}`
  )
  assert.ok(
    distances[2] <= 75 && distances[3] <= 75 && distances[4] <= 75,
    `last three points should be inside 75 m, got ${distances.slice(2)}`
  )
})

test("Koridor Armada data and pipeline describe a backend exercise without exposing identifiers", () => {
  const armada = PORTFOLIO_PROJECTS.find((p) => p.id === "armada")
  assert.ok(armada, "armada project must exist")

  const combined = [
    JSON.stringify(armada),
    JSON.stringify(PIPELINE_STEPS),
    JSON.stringify(EVIDENCE_FACTS),
  ].join("\n")

  for (const token of [
    "KRD-014",
    "latihan backend",
    "3 detik",
    "4 bus",
    "1 Desember 2026",
  ]) {
    assert.ok(
      combined.includes(token),
      `expected new identifier ${JSON.stringify(token)} in portfolio data`
    )
  }

  assert.doesNotMatch(
    combined,
    /bus_id|bus_positions|zona_depot|koridor\.events|armada\.geofence|75 m|payload/i
  )
  const depotPhase = HERO_PHASES.find((p) => p.id === "depot")
  assert.equal(depotPhase?.shortLabel, "Area depot")
  assert.ok(depotPhase?.description.includes("area depot"))

  const simBoard = readRepoFile("components/simulation-board.tsx")
  const miniMap = readRepoFile("components/fleet-mini-map.tsx")
  const pipelineProgress = readRepoFile("components/pipeline-progress.tsx")
  assert.ok(simBoard.includes("Bus KRD-014 (1 Desember 2026)"))
  assert.ok(simBoard.includes("08.00.12 WIB"))
  assert.ok(simBoard.includes("Rentang 08.00.03 - 08.00.09"))
  assert.ok(miniMap.includes("KRD-014"))
  assert.ok(pipelineProgress.includes("value: 3"))
  assert.ok(pipelineProgress.includes("value: 5"))
})

test("Portal claims and repository statuses match verified implementation", () => {
  const readme = readRepoFile("README.md")
  const readmeId = readRepoFile("README.id.md")
  const agents = readRepoFile("AGENTS.md")
  const portfolioSource = readRepoFile("lib/portfolio-data.ts")
  const blueprints = readRepoFile("components/koridor-blueprints.tsx")
  const techLogos = readRepoFile("components/tech-logos.tsx")

  for (const [label, content] of [
    ["README.md", readme],
    ["README.id.md", readmeId],
    ["AGENTS.md", agents],
    ["lib/portfolio-data.ts", portfolioSource.replace(CONTACT.headline, "")],
  ]) {
    assert.doesNotMatch(
      content,
      /full-?stack/i,
      `${label} must not claim unverified fullstack status`
    )
  }

  assert.equal(CONTACT.role, "Frontend Engineer")
  assert.match(
    CONTACT.headline,
    /Frontend Engineer.*Fullstack Engineer.*Jakarta/
  )

  const halte = PORTFOLIO_PROJECTS.find((p) => p.id === "halte")
  const halteA11y = halte?.keySpecs.find((s) => s.label === "Aksesibilitas")
  assert.equal(
    halteA11y?.value,
    "Target WCAG 2.2 AA (keyboard, pembaca layar, kontras); pengujian direncanakan"
  )

  const halteFrontendRepo = PORTFOLIO_REPOS.find(
    (r) => r.repo === "panduan-akses-halte-frontend"
  )
  assert.ok(halteFrontendRepo?.stack.includes("Target WCAG 2.2 AA"))
  assert.ok(halteFrontendRepo?.access.startsWith("Belum dibangun"))

  const armadaBackendRepo = PORTFOLIO_REPOS.find(
    (r) => r.repo === "dashboard-armada-bus-backend"
  )
  assert.ok(armadaBackendRepo?.access.startsWith("Tahap awal"))

  assert.ok(blueprints.includes("HALTE · AKSES"))
  assert.ok(!techLogos.includes('id: "wcag"'))

  const a11yFact = EVIDENCE_FACTS.find((f) => f.tag === "AKSESIBILITAS")
  assert.equal(a11yFact?.title, "Keyboard & gerak minimal")
  assert.equal(
    a11yFact?.detail,
    "Dapat dioperasikan lewat keyboard (Tab, panah, Escape) dan menghormati prefers-reduced-motion."
  )

  assert.ok(
    HERO_PHASES.some((p) => /rancangan/i.test(p.description)),
    "HERO_PHASES should mark unbuilt data flow as rancangan"
  )
  assert.ok(
    PIPELINE_STEPS.every((s) => /rancangan|tahap awal/i.test(s.detail)),
    "PIPELINE_STEPS should mark unbuilt steps as rancangan or tahap awal"
  )
})

test("Case studies mark designed access routes and expose the active simulation", () => {
  const armada = PORTFOLIO_PROJECTS.find(({ id }) => id === "armada")
  const halte = PORTFOLIO_PROJECTS.find(({ id }) => id === "halte")
  assert.ok(armada && halte)
  assert.match(armada.accessNote, /Rancangan akses operator.*\/login/)
  assert.match(
    armada.ogDescription,
    /simulasi tersedia di portal.*backend Armada masih tahap awal/i
  )
  assert.match(halte.accessNote, /Rancangan akses.*\/halte/)
  assert.match(halte.ogDescription, /rancangan.*jalur tanpa tangga/i)
  assert.ok(
    PORTFOLIO_PROJECTS.every(
      ({ demoHref, isDemoReady }) => demoHref === null && !isDemoReady
    )
  )
  const architecture = EVIDENCE_FACTS.find(({ tag }) => tag === "ARSITEKTUR")
  assert.match(
    architecture.detail,
    /Portal dan simulasi aktif.*backend Armada.*tahap awal.*frontend Armada terpisah.*frontend dan backend Halte.*rancang/i
  )
})

test("Halte fixture timeline keeps 09.00 WIB status when late 08.30 WIB report arrives", () => {
  assert.deepEqual(
    HALTE_FIXTURE_TIMELINE.map((step) => step.id),
    ["initial", "disruption", "late-report"]
  )

  const [initial, disruption, lateReport] = HALTE_FIXTURE_TIMELINE
  const north = (step) => step.rows.find((row) => row.door === "Pintu Utara")
  const south = (step) => step.rows.find((row) => row.door === "Pintu Selatan")

  assert.equal(north(initial)?.status, "Tersedia")
  assert.equal(north(initial)?.observedAt, "08.00 WIB")
  assert.equal(north(disruption)?.status, "Terganggu")
  assert.equal(north(disruption)?.observedAt, "09.00 WIB")
  assert.equal(north(lateReport)?.status, "Terganggu")
  assert.equal(north(lateReport)?.observedAt, "09.00 WIB")
  assert.match(lateReport.summary, /08\.30 WIB.*09\.20 WIB.*09\.00 WIB/)

  for (const step of HALTE_FIXTURE_TIMELINE) {
    assert.equal(south(step)?.status, "Belum terverifikasi")
  }
})

test("URL helpers, slug lookup, and referenced public assets stay valid", () => {
  assert.equal(
    getRepoUrl("koridor-portal"),
    "https://github.com/hadidwirsty/koridor-portal"
  )
  assert.equal(getProjectBySlug("koridor-armada")?.id, "armada")
  assert.equal(getProjectBySlug("koridor-halte")?.id, "halte")
  assert.equal(getProjectBySlug("tidak-ada"), undefined)

  const previousSiteUrl = process.env.NEXT_PUBLIC_SITE_URL
  try {
    delete process.env.NEXT_PUBLIC_SITE_URL
    assert.equal(getSiteUrl(), "http://localhost:3000")

    process.env.NEXT_PUBLIC_SITE_URL = "   "
    assert.equal(getSiteUrl(), "http://localhost:3000")

    process.env.NEXT_PUBLIC_SITE_URL = "https://koridor.vercel.app///"
    assert.equal(getSiteUrl(), "https://koridor.vercel.app")
  } finally {
    if (previousSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = previousSiteUrl
    }
  }

  const publicAssets = [
    "/og-koridor.jpg",
    ...HERO_PHASES.flatMap((phase) => [phase.image, phase.videoSrc]),
    ...PORTFOLIO_PROJECTS.flatMap((project) => [
      project.miniatureImage,
      project.modelSrc,
      project.ogImage,
    ]),
  ].filter(Boolean)

  for (const assetPath of publicAssets) {
    const filePath = path.join(
      ROOT_DIR,
      "public",
      assetPath.replace(/^\/+/, "")
    )
    assert.ok(
      fs.existsSync(filePath),
      `referenced public asset must exist: ${assetPath}`
    )
  }
})
