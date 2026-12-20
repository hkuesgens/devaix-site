import { Atom, Building2, Heart, Hexagon, Landmark, ShoppingBag } from 'lucide-react'
import { getDictionary, type Locale } from '@/lib/i18n'

const stack = [
  { icon: Atom, label: 'React' },
  { icon: Hexagon, label: 'Node' },
  { icon: ShoppingBag, label: 'Shopify API' },
]

export function StudioStrip({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const t = dict.studio

  return (
    <section id="studio" aria-labelledby="studio-title" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
            <Building2 className="hidden size-4 md:block" aria-hidden="true" />
            <Heart className="size-4 md:hidden" aria-hidden="true" />
          </span>
          <div>
            <h2 id="studio-title" className="text-base font-medium text-foreground">
              <span className="hidden md:inline">DevAix Studio &bull; </span>
              {t.madeIn}
              <span className="hidden md:inline">
                {` ${t.with} `}
                <Heart className="inline size-4 align-[-2px]" aria-label={dict.a11y.love} />
              </span>
            </h2>
            <p className="text-sm text-muted-foreground md:hidden">{t.origin}</p>
          </div>
        </div>

        <div className="hidden flex-wrap items-center gap-3 md:flex">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Landmark className="size-4" aria-hidden="true" />
            {t.origin}
          </p>
          <ul className="flex items-center gap-2" aria-label={dict.a11y.tech}>
            {stack.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground/85"
              >
                <Icon className="size-3.5 text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
