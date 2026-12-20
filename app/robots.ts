import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://devaix.com/sitemap.xml',
    host: 'https://devaix.com',
  }
}
