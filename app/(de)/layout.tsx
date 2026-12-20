import '../globals.css'
import { RootDocument, buildRootMetadata } from '@/components/root-document'

export { viewport } from '@/components/root-document'

export const metadata = buildRootMetadata('de')

export default function GermanRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument locale="de">{children}</RootDocument>
}
