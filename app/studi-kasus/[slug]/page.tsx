import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import { DioramaViewer } from "@/components/diorama-viewer"
import { KoridorLogo } from "@/components/koridor-logo"
import { SiteFooter } from "@/components/site-footer"
import { ThemeModeSwitch } from "@/components/theme-mode-switch"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  getProjectBySlug,
  getRepoUrl,
  getSiteUrl,
  PORTFOLIO_PROJECTS,
} from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams(): Array<{ slug: string }> {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: "Studi Kasus Tidak Ditemukan | Koridor",
    }
  }

  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: {
      canonical: `/studi-kasus/${project.slug}`,
    },
    openGraph: {
      title: project.seoTitle,
      description: project.ogDescription,
      url: `/studi-kasus/${project.slug}`,
      siteName: "Koridor",
      type: "article",
      locale: "id_ID",
      images: [
        {
          url: project.ogImage,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: project.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.seoTitle,
      description: project.ogDescription,
      images: [project.ogImage],
    },
  }
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const siteUrl = getSiteUrl()
  const pageUrl = `${siteUrl}/studi-kasus/${project.slug}`
  const otherProject = PORTFOLIO_PROJECTS.find(
    (item) => item.slug !== project.slug
  )

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: project.seoTitle,
        description: project.seoDescription,
        url: pageUrl,
        inLanguage: "id-ID",
        image: `${siteUrl}${project.ogImage}`,
        author: {
          "@id": `${siteUrl}/#person`,
        },
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Koridor",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: project.name,
            item: pageUrl,
          },
        ],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-ring"
      >
        Lewati ke konten utama
      </a>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-13 max-w-7xl items-center justify-between px-4 sm:h-14 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Koridor, kembali ke beranda"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-lg px-1 text-foreground transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <KoridorLogo priority className="h-6 w-auto shrink-0 sm:h-7" />
            <span className="font-mono text-sm font-semibold tracking-[0.18em] uppercase">
              Koridor
            </span>
          </Link>

          <ThemeModeSwitch variant="default" placement="header" />
        </div>
      </header>

      <main
        id="konten-utama"
        className="mx-auto max-w-7xl px-4 pt-4 pb-10 sm:px-6 sm:pt-6 sm:pb-12 lg:px-8 lg:pt-7 lg:pb-14"
      >
        <Link
          href="/#aplikasi"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Kembali ke daftar aplikasi</span>
        </Link>

        {/* Hero dua kolom padat: narasi + CTA di kiri, diorama 3D + spesifikasi di kanan */}
        <section
          aria-labelledby="case-study-title"
          className="mt-3 grid grid-cols-1 gap-6 pb-8 sm:mt-4 sm:gap-7 sm:pb-9 lg:grid-cols-[1.06fr_0.94fr] lg:items-start lg:gap-10 lg:pb-10"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-semibold tracking-wider text-primary-ink uppercase">
                {project.code}
              </span>
              <Badge
                variant="outline"
                className="h-auto rounded-md bg-muted px-2.5 py-0.5 font-mono text-xs font-medium"
              >
                {project.statusLabel}
              </Badge>
            </div>

            <h1
              id="case-study-title"
              className="mt-2.5 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
            >
              {project.name}
            </h1>

            <p className="mt-2 font-heading text-lg leading-snug font-medium text-foreground/90 sm:text-xl">
              {project.storyHeadline}
            </p>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              {project.storyParagraphs.map((paragraph, index) => (
                <p key={`${project.id}-story-${index}`}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-1 border-t border-border pt-3.5 font-mono text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <span>Target pengguna: {project.role}</span>
              <span className="hidden sm:inline" aria-hidden="true">
                &middot;
              </span>
              <span>{project.accessNote}</span>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href={getRepoUrl(project.repos.frontend)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "min-h-11 w-full justify-center gap-2 px-4 sm:w-auto"
                )}
              >
                <span>Repositori frontend</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only"> (buka di tab baru)</span>
              </a>

              <a
                href={getRepoUrl(project.repos.backend)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "min-h-11 w-full justify-center gap-2 px-4 sm:w-auto"
                )}
              >
                <span>Repositori backend</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only"> (buka di tab baru)</span>
              </a>

              <Link
                href="/#simulasi"
                className={cn(
                  buttonVariants({ variant: "link", size: "lg" }),
                  "min-h-11 w-full justify-center gap-1.5 border border-border px-4 text-primary-ink hover:border-primary/40 sm:w-auto sm:border-0 sm:px-2"
                )}
              >
                <span>Uji di Papan Simulasi</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:-mt-4">
            <DioramaViewer
              posterImage={project.miniatureImage}
              modelSrc={project.modelSrc}
              alt={project.miniatureAlt}
            />

            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <strong className="font-mono font-semibold text-foreground">
                {project.highlightMetric}
              </strong>{" "}
              {project.highlightLabel}
            </p>

            <dl className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.keySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-border/80 bg-muted/40 px-3.5 py-2.5"
                >
                  <dt className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                    {spec.label}
                  </dt>
                  <dd className="mt-0.5 text-xs leading-snug font-medium text-foreground sm:text-[13px]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Alur kerja 3 langkah bernomor */}
        <section
          aria-labelledby="workflow-heading"
          className="border-t border-border py-7 sm:py-9 lg:py-10"
        >
          <h2
            id="workflow-heading"
            className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            {project.workflowTitle}
          </h2>

          <ol className="mt-4 grid grid-cols-1 gap-5 sm:mt-5 md:grid-cols-3 md:gap-7">
            {project.workflowSteps.map((item) => (
              <li key={item.step} className="space-y-1.5">
                <h3 className="font-heading text-base font-semibold text-foreground">
                  <span className="font-mono text-primary-ink">
                    {item.step}.
                  </span>{" "}
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Keputusan rekayasa & tanggung jawab lapisan */}
        <section
          aria-labelledby="decisions-heading"
          className="border-t border-border py-7 sm:py-9 lg:py-10"
        >
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="decisions-heading"
              className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
            >
              Keputusan rekayasa per lapisan
            </h2>
            <p className="font-mono text-xs text-muted-foreground">
              {project.repos.frontend} &amp; {project.repos.backend}
            </p>
          </div>

          <ul className="mt-4 grid grid-cols-1 gap-3.5 sm:mt-5 sm:grid-cols-2 sm:gap-4">
            {project.layers.map((item) => (
              <li
                key={item.layer}
                className="rounded-xl border border-border bg-card p-4 sm:p-5"
              >
                <h3 className="font-mono text-xs font-semibold tracking-wider text-primary-ink uppercase">
                  {item.layer}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-card-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Navigasi bawah ke studi kasus lain */}
        <nav
          aria-label="Navigasi antar studi kasus"
          className="flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <Link
            href="/#aplikasi"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Kembali ke daftar aplikasi</span>
          </Link>

          {otherProject && (
            <Link
              href={`/studi-kasus/${otherProject.slug}`}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary-ink underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span>Studi kasus lainnya: {otherProject.name}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </main>

      <SiteFooter linkPrefix="/" />
    </div>
  )
}
