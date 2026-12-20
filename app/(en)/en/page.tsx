import type { Metadata } from 'next'
import { HomePage } from '@/components/home-page'
import { languageAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  alternates: { canonical: '/en', languages: languageAlternates('home') },
  openGraph: { url: '/en' },
}

export default function Page() {
  return <HomePage locale="en" />
}
