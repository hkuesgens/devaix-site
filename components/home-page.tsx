import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { FlagshipApp } from '@/components/flagship-app'
import { StudioStrip } from '@/components/studio-strip'
import { SiteFooter } from '@/components/site-footer'
import { SkipLink } from '@/components/skip-link'
import { getDictionary, routes, siteUrl, type Locale } from '@/lib/i18n'

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const pageUrl = `${siteUrl}${routes[locale].home === '/' ? '' : routes[locale].home}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'DevAix',
        url: siteUrl,
        logo: `${siteUrl}/apple-icon.png`,
        email: 'info@devaix.com',
        address: { '@type': 'PostalAddress', addressLocality: 'Aachen', addressCountry: 'DE' },
        knowsAbout: ['Shopify app development', 'Web development', 'React', 'Node.js', 'E-commerce'],
      },
      {
        '@type': 'WebSite',
        '@id': `${pageUrl}/#website`,
        url: pageUrl,
        name: 'DevAix',
        inLanguage: locale === 'de' ? 'de-DE' : 'en-US',
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        name: `Mergify – ${t.flagship.subtitle}`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Shopify',
        description: t.flagship.appDescription,
        inLanguage: locale === 'de' ? 'de-DE' : 'en-US',
        publisher: { '@id': `${siteUrl}/#organization` },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <SkipLink label={t.a11y.skip} />
      <SiteHeader locale={locale} routeKey="home" />
      <main id="main">
        <Hero locale={locale} />
        <FlagshipApp locale={locale} />
        <StudioStrip locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}
