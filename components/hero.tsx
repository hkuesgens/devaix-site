import Image from 'next/image'
import { getDictionary, sectionHref, type Locale } from '@/lib/i18n'

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).hero

  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-5 pt-8 pb-10 md:px-8 md:pt-20 md:pb-16">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
        <div className="flex flex-col gap-5 lg:flex-1">
          <h1
            id="hero-title"
            className="text-4xl font-bold leading-tight tracking-tight text-balance text-foreground md:text-5xl lg:text-[3.25rem]"
          >
            {t.titleA} <span className="block text-primary">{t.titleB}</span>
          </h1>
          <p className="max-w-md text-base leading-relaxed text-pretty text-foreground/80 md:text-lg">{t.lead}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={sectionHref(locale, 'apps')}
              className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90 md:h-11 md:text-base"
            >
              {t.primary}
            </a>
            <a
              href={sectionHref(locale, 'studio')}
              className="inline-flex h-10 items-center rounded-md border border-input bg-card px-5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted md:h-11 md:text-base"
            >
              {t.secondary}
            </a>
          </div>
        </div>

        <figure className="lg:flex-1">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-xl shadow-foreground/5">
            <div className="flex items-center gap-1.5 border-b border-border px-3 py-2" aria-hidden="true">
              <span className="size-2 rounded-full bg-muted-foreground/30" />
              <span className="size-2 rounded-full bg-muted-foreground/30" />
              <span className="size-2 rounded-full bg-muted-foreground/30" />
            </div>
            <Image
              src="/images/dashboard.png"
              alt={t.imageAlt}
              width={1280}
              height={800}
              priority
              className="h-auto w-full"
            />
          </div>
        </figure>
      </div>
    </section>
  )
}
