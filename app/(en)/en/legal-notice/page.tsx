import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage, LegalSection, Placeholder, legalLinkClass as linkClass } from '@/components/legal-page'
import { languageAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Legal notice',
  description: 'Legal notice (Impressum) and provider information for DevAix Studio, Aachen, Germany, pursuant to § 5 DDG.',
  alternates: { canonical: '/en/legal-notice', languages: languageAlternates('imprint') },
}

export default function LegalNoticePage() {
  return (
    <LegalPage locale="en" routeKey="imprint" title="Legal notice">
      <p className="text-sm text-muted-foreground">
        This is a translation provided for convenience. The legally binding version is the{' '}
        <Link href="/impressum" hrefLang="de" className={linkClass}>
          German Impressum
        </Link>
        .
      </p>

      <LegalSection title="Information pursuant to § 5 DDG">
        <address className="not-italic">
          DevAix Studio
          <br />
          <Placeholder>Owner&apos;s full name</Placeholder>
          <br />
          <Placeholder>Street and number</Placeholder>
          <br />
          <Placeholder>Postcode</Placeholder> Aachen
          <br />
          Germany
        </address>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Email:{' '}
          <a href="mailto:hallo@devaix.com" className={linkClass}>
            hallo@devaix.com
          </a>
          <br />
          Phone: <Placeholder>+49 241 000000</Placeholder>
        </p>
      </LegalSection>

      <LegalSection title="VAT ID">
        <p>
          VAT identification number pursuant to § 27a of the German VAT Act: <Placeholder>DE000000000</Placeholder>
        </p>
      </LegalSection>

      <LegalSection title="Responsible for content pursuant to § 18 (2) MStV">
        <p>
          <Placeholder>Full name</Placeholder>, address as above
        </p>
      </LegalSection>

      <LegalSection title="EU dispute resolution">
        <p>
          The European Commission provides a platform for online dispute resolution (ODR):{' '}
          <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className={linkClass}>
            ec.europa.eu/consumers/odr
          </a>
          . You can find our email address above.
        </p>
      </LegalSection>

      <LegalSection title="Consumer dispute resolution">
        <p>We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.</p>
      </LegalSection>

      <LegalSection title="Liability for content">
        <p>
          As a service provider, we are responsible for our own content on these pages in accordance with general law. We
          are not obliged to monitor transmitted or stored third-party information or to investigate circumstances that
          indicate illegal activity. If we become aware of any legal violations, we will remove such content immediately.
        </p>
      </LegalSection>

      <LegalSection title="Liability for links">
        <p>
          Our website contains links to external third-party websites whose content we cannot influence. The respective
          provider or operator is always responsible for the content of linked pages. If we become aware of any legal
          violations, we will remove such links immediately.
        </p>
      </LegalSection>

      <LegalSection title="Copyright">
        <p>
          The content and works created by the site operators on these pages are subject to German copyright law.
          Reproduction, editing, distribution and any kind of use beyond the limits of copyright law require the written
          consent of the respective author.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
