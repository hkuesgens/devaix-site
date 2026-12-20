import type { Metadata } from 'next'
import { HomePage } from '@/components/home-page'
import { languageAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: languageAlternates('home') },
  openGraph: { url: '/' },
}

export default function Page() {
  return <HomePage locale="de" />
}
