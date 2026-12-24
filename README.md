**English** · [Bahasa Indonesia](README.id.md)

# Koridor

![Koridor homepage showing the first chapter about bus coordinates](docs/assets/readme/hero.webp)

If you filter a bus’s GPS history to an earlier time, where should the map show its latest position? Koridor lets you explore that question and see how a late report affects access information at a bus stop.

[Try the simulation](https://koridor.vercel.app/#simulasi) · [Explore the data](lib/portfolio-data.ts) · [View the tests](tests/portfolio-data.test.mjs)

> This repository contains the Indonesian-language frontend. Both examples run in the browser with simulated data. The case studies describe proposed services. For current travel information, consult the transit operator.

## Two experiments

1. **[Koridor Armada](https://koridor.vercel.app/studi-kasus/koridor-armada)** — Select **Rentang 08.00.03 - 08.00.09**. The history shrinks from five GPS points to three. The latest position still comes from 08:00:12 WIB.
2. **[Koridor Halte](https://koridor.vercel.app/studi-kasus/koridor-halte)** — Select **Gangguan baru**, then **Laporan lama**. The report approved at 09:20 describes conditions at 08:30. The 09:00 observation still determines the north entrance status.

![Filtered GPS trail alongside the access history for Halte Latihan Merpati](docs/assets/readme/desktop.webp)

Compare the last timestamp in the table with **Posisi terakhir**. On the right, the north entrance remains **Terganggu** (disrupted), while the south lift is still unverified.

<details>
<summary>Mobile view · Entrance status and observation times</summary>

<img src="docs/assets/readme/mobile.webp" width="358" alt="North entrance disrupted and south lift unverified after the late report">

</details>

## Architecture

Next.js 16 generates a page for each case study at build time. On the homepage, React 19 handles the filters and timeline locally.

```mermaid
flowchart TD
  D["Local data"] --> P["Homepage"]
  D --> S["Case studies"]
  P --> B["Simulation board"]
  S --> V["3D models"]
  B --> T["Select a GPS range or a stop report"]
  T --> R["GPS history and stop access"]
```

- [Simulation board](components/simulation-board.tsx) keeps the selected GPS range separate from the latest position. The stop timeline uses predefined snapshots for each review step.
- [Case study pages](app/studi-kasus/%5Bslug%5D/page.tsx) pair the proposed architecture with an [interactive 3D viewer](components/diorama-viewer.tsx). Rotate and zoom the bus and stop models.
- [Homepage](app/page.tsx) combines the four opening chapters, simulation and architecture overview. Tailwind CSS 4 and Motion handle layout and transitions.

## Run locally

Use Node.js 22.18+ (22.x) and pnpm 10 to run the tests with native TypeScript support.

```sh
git clone https://github.com/hadidwirsty/portofolio-transportasi-frontend.git
cd portofolio-transportasi-frontend
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to override the base URL for metadata and the sitemap.

## Verification

```sh
pnpm test
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

[Muhammad Hadid Wiransetyo](https://github.com/hadidwirsty) · [Koridor](https://koridor.vercel.app) · [LinkedIn](https://linkedin.com/in/hadidwirsty)

© 2026 Muhammad Hadid Wiransetyo. All rights reserved.
