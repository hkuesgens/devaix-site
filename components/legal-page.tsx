import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SkipLink } from '@/components/skip-link'
import { getDictionary, routes, type Locale, type RouteKey } from '@/lib/i18n'

type LegalPageProps = {
  locale: Locale
  routeKey: RouteKey
  title: string
  children: React.ReactNode
}

export function LegalPage({ locale, routeKey, title, children }: LegalPageProps) {
  const t = getDictionary(locale)

  return (
    <>
      <SkipLink label={t.a11y.skip} />
      <SiteHeader locale={locale} routeKey={routeKey} />
      <main id="main" className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-16">
        <nav aria-label={t.a11y.breadcrumb} className="mb-6">
          <Link
            href={routes[locale].home}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.legal.back}
          </Link>
        </nav>
        <article className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-10">
          <header className="mb-8 flex flex-col gap-2 border-b border-border pb-6">
            <h1 className="text-2xl font-bold tracking-tight text-balance break-words hyphens-auto text-foreground sm:text-3xl md:text-4xl">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t.legal.updated}: {t.legal.updatedValue}
            </p>
          </header>
          <div className="flex flex-col gap-8">{children}</div>
        </article>
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold text-foreground md:text-xl">{title}</h2>
      <div className="flex flex-col gap-3 text-base leading-relaxed text-foreground/85">{children}</div>
    </section>
  )
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return <mark className="rounded-sm bg-accent px-1 text-accent-foreground">{children}</mark>
}

export const legalLinkClass = 'text-primary underline underline-offset-4 hover:opacity-80'
