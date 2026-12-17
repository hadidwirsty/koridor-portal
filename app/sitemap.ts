import type { MetadataRoute } from "next"

import { getSiteUrl, PORTFOLIO_PROJECTS } from "@/lib/portfolio-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl()
  const now = new Date()

  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...PORTFOLIO_PROJECTS.map((project) => ({
      url: `${siteUrl}/studi-kasus/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
