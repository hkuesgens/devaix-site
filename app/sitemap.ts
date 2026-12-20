import type { MetadataRoute } from 'next'
import { routes, siteUrl, type RouteKey } from '@/lib/i18n'

const pages: { key: RouteKey; priority: number; changeFrequency: 'monthly' | 'yearly' }[] = [
  { key: 'home', priority: 1, changeFrequency: 'monthly' },
  { key: 'imprint', priority: 0.3, changeFrequency: 'yearly' },
  { key: 'privacy', priority: 0.3, changeFrequency: 'yearly' },
]

const absolute = (path: string) => (path === '/' ? siteUrl : `${siteUrl}${path}`)

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return pages.flatMap(({ key, priority, changeFrequency }) => {
    const languages = { de: absolute(routes.de[key]), en: absolute(routes.en[key]) }
    return (['de', 'en'] as const).map((locale) => ({
      url: absolute(routes[locale][key]),
      lastModified,
      changeFrequency,
      priority: locale === 'de' ? priority : priority * 0.9,
      alternates: { languages },
    }))
  })
}
