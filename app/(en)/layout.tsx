import '../globals.css'
import { RootDocument, buildRootMetadata } from '@/components/root-document'

export { viewport } from '@/components/root-document'

export const metadata = buildRootMetadata('en')

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="en">{children}</RootDocument>
}
