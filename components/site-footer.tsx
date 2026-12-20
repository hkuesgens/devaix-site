import Link from 'next/link'
import { getDictionary, routes, type Locale } from '@/lib/i18n'

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)

  return (
    <footer id="kontakt" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-6 text-sm text-muted-foreground md:px-8">
        <address className="not-italic">
          <a href="mailto:hallo@devaix.com" className="hover:text-primary">
            hallo@devaix.com
          </a>
        </address>
        <nav aria-label={dict.a11y.legal}>
          <ul className="flex items-center gap-2">
            <li>&copy; {new Date().getFullYear()} DevAix</li>
            <li aria-hidden="true">&bull;</li>
            <li>
              <Link href={routes[locale].imprint} className="hover:text-foreground">
                {dict.footer.imprint}
              </Link>
            </li>
            <li aria-hidden="true">&bull;</li>
            <li>
              <Link href={routes[locale].privacy} className="hover:text-foreground">
                {dict.footer.privacy}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
