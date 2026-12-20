import { ArrowLeftRight, Copy, Link2, Shuffle, ShoppingBag } from 'lucide-react'
import { getDictionary, type Locale } from '@/lib/i18n'

const featureIcons = [ArrowLeftRight, Copy, Link2]

export function FlagshipApp({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const t = dict.flagship

  return (
    <section id="apps" aria-labelledby="apps-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-12 md:px-8 md:pb-16">
      <h2 id="apps-title" className="sr-only md:not-sr-only md:mb-4 md:block md:text-xl md:font-medium md:text-foreground">
        {t.heading}
      </h2>

      <article
        aria-labelledby="mergify-title"
        className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 shadow-sm md:flex-row md:items-center md:justify-between md:p-6"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Shuffle className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 id="mergify-title" className="text-lg font-semibold text-foreground">
                Mergify<span className="hidden md:inline"> &bull; {t.subtitle}</span>
              </h3>
              <p className="text-sm text-muted-foreground">{t.type}</p>
            </div>
          </div>

          <ul className="flex flex-col gap-2.5">
            {t.features.map((text, i) => {
              const Icon = featureIcons[i]
              return (
                <li key={text} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85">
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              )
            })}
          </ul>
        </div>

        <a
          href="https://apps.shopify.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted"
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          <span className="md:hidden">{t.ctaShort}</span>
          <span className="hidden md:inline">{t.ctaLong}</span>
          <span className="sr-only"> {dict.a11y.newTab}</span>
        </a>
      </article>
    </section>
  )
}
