import { Analytics } from '@vercel/analytics/next'
import { Inter } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { getDictionary, siteUrl, type Locale } from '@/lib/i18n'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f6f8',
  width: 'device-width',
  initialScale: 1,
}

export function buildRootMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale)
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: '%s | DevAix' },
    description: t.meta.description,
    applicationName: 'DevAix',
    keywords:
      locale === 'de'
        ? ['Shopify App', 'Shopify Entwicklung', 'Webentwicklung Aachen', 'E-Commerce Agentur', 'Mergify', 'Kunden zusammenführen Shopify']
        : ['Shopify app', 'Shopify development', 'web development Aachen', 'e-commerce agency', 'Mergify', 'merge Shopify customers'],
    authors: [{ name: 'DevAix Studio', url: siteUrl }],
    creator: 'DevAix Studio',
    publisher: 'DevAix Studio',
    generator: 'v0.app',
    openGraph: {
      type: 'website',
      locale: t.ogLocale,
      alternateLocale: locale === 'de' ? ['en_US'] : ['de_DE'],
      siteName: 'DevAix',
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: '/images/dashboard.png', width: 1280, height: 800, alt: t.meta.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: ['/images/dashboard.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    icons: {
      icon: [
        { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
        { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
        { url: '/icon.svg', type: 'image/svg+xml' },
      ],
      apple: '/apple-icon.png',
    },
  }
}

export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${inter.className} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
