'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { getDictionary, routes, sectionHref, type Locale, type RouteKey } from '@/lib/i18n'

type SiteHeaderProps = {
  locale: Locale
  routeKey: RouteKey
}

const locales: Locale[] = ['de', 'en']

function LanguageSwitch({ locale, routeKey, label }: SiteHeaderProps & { label: string }) {
  return (
    <nav aria-label={label} className="flex items-center gap-1.5 text-sm">
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 && (
            <span aria-hidden="true" className="text-border">
              |
            </span>
          )}
          <Link
            href={routes[l][routeKey]}
            hrefLang={l}
            lang={l}
            aria-current={l === locale ? 'page' : undefined}
            className={cn(
              'uppercase transition-colors',
              l === locale ? 'font-semibold text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <span aria-hidden="true">{l}</span>
            <span className="sr-only">{l === 'de' ? 'Deutsch' : 'English'}</span>
          </Link>
        </span>
      ))}
    </nav>
  )
}

export function SiteHeader({ locale, routeKey }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const t = getDictionary(locale)

  const navItems = [
    { label: t.nav.apps, href: sectionHref(locale, 'apps') },
    { label: t.nav.studio, href: sectionHref(locale, 'studio') },
    { label: t.nav.contact, href: sectionHref(locale, 'kontakt') },
    { label: t.nav.blog, href: sectionHref(locale, 'blog') },
  ]
  const ctaHref = sectionHref(locale, 'kontakt')

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur supports-[backdrop-filter]:bg-card/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Logo href={routes[locale].home} label={t.a11y.home} />

        <nav aria-label={t.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 md:gap-6">
          <LanguageSwitch locale={locale} routeKey={routeKey} label={t.a11y.language} />
          <a
            href={ctaHref}
            className="hidden h-9 items-center rounded-md bg-ink px-4 text-sm font-medium text-ink-foreground transition-opacity hover:opacity-90 md:inline-flex"
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-md text-foreground hover:bg-muted md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label={t.a11y.mobileNav}
        className={cn('border-t border-border bg-card md:hidden', open ? 'block' : 'hidden')}
      >
        <ul className="flex flex-col px-5 py-3">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-medium text-foreground hover:text-primary"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2 pb-1">
            <a
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="flex h-11 items-center justify-center rounded-md bg-ink text-sm font-medium text-ink-foreground"
            >
              {t.nav.cta}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
