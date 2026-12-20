import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage, LegalSection, Placeholder, legalLinkClass as linkClass } from '@/components/legal-page'
import { languageAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'Privacy policy of DevAix Studio, Aachen: how we process personal data under the GDPR.',
  alternates: { canonical: '/en/privacy', languages: languageAlternates('privacy') },
}

export default function PrivacyPage() {
  return (
    <LegalPage locale="en" routeKey="privacy" title="Privacy policy">
      <p className="text-sm text-muted-foreground">
        This is a translation provided for convenience. The legally binding version is the{' '}
        <Link href="/datenschutz" hrefLang="de" className={linkClass}>
          German Datenschutzerklärung
        </Link>
        .
      </p>

      <LegalSection title="1. Controller">
        <p>The controller responsible for data processing on this website within the meaning of the GDPR is:</p>
        <address className="not-italic">
          DevAix Studio, <Placeholder>Full name</Placeholder>
          <br />
          <Placeholder>Street and number</Placeholder>, <Placeholder>Postcode</Placeholder> Aachen, Germany
          <br />
          Email:{' '}
          <a href="mailto:hallo@devaix.com" className={linkClass}>
            hallo@devaix.com
          </a>
        </address>
        <p>
          Further details can be found in our{' '}
          <Link href="/en/legal-notice" className={linkClass}>
            legal notice
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Hosting">
        <p>
          This website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. When you visit the
          website, Vercel processes technically necessary data (e.g. IP address, date and time of access, page requested,
          browser type) in server log files in order to deliver the website and keep it secure.
        </p>
        <p>
          The legal basis is Art. 6(1)(f) GDPR (legitimate interest in secure and stable operation). Vercel is certified
          under the EU-US Data Privacy Framework; in addition, the European Commission&apos;s standard contractual clauses
          apply.
        </p>
      </LegalSection>

      <LegalSection title="3. Analytics with Vercel Web Analytics">
        <p>
          We use Vercel Web Analytics to evaluate the use of our website in anonymised form. No cookies are set and no data
          is stored that would allow individual visitors to be identified. Visitors are distinguished by a hash value that
          changes daily.
        </p>
        <p>The legal basis is Art. 6(1)(f) GDPR (legitimate interest in improving our website).</p>
      </LegalSection>

      <LegalSection title="4. Fonts">
        <p>
          The font used on this website is served locally from our own server. No connection is made to servers of Google
          or any other third party when the page is loaded.
        </p>
      </LegalSection>

      <LegalSection title="5. Contact by email">
        <p>
          If you contact us by email, we process the information you provide (e.g. name, email address, content of your
          message) solely to handle your enquiry. The legal basis is Art. 6(1)(b) GDPR where your enquiry relates to a
          contract, otherwise Art. 6(1)(f) GDPR. The data is deleted once it is no longer needed for this purpose, unless
          statutory retention periods apply.
        </p>
      </LegalSection>

      <LegalSection title="6. Links to external websites">
        <p>
          Our website contains links to external services, such as the Shopify App Store. Data is only transmitted to the
          respective provider once you click such a link. The respective provider is solely responsible for data
          processing on their site.
        </p>
      </LegalSection>

      <LegalSection title="7. SSL/TLS encryption">
        <p>
          For security reasons, this website uses SSL/TLS encryption. You can recognise an encrypted connection by
          &ldquo;https://&rdquo; in your browser&apos;s address bar.
        </p>
      </LegalSection>

      <LegalSection title="8. Your rights">
        <p>You have the right at any time to:</p>
        <ul className="flex list-disc flex-col gap-1.5 pl-5">
          <li>access the data stored about you (Art. 15 GDPR)</li>
          <li>rectification of inaccurate data (Art. 16 GDPR)</li>
          <li>erasure (Art. 17 GDPR) and restriction of processing (Art. 18 GDPR)</li>
          <li>data portability (Art. 20 GDPR)</li>
          <li>object to processing based on legitimate interests (Art. 21 GDPR)</li>
          <li>withdraw any consent given, with effect for the future (Art. 7(3) GDPR)</li>
        </ul>
        <p>
          To exercise these rights, simply contact{' '}
          <a href="mailto:hallo@devaix.com" className={linkClass}>
            hallo@devaix.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="9. Right to lodge a complaint">
        <p>
          You have the right to lodge a complaint with a data protection supervisory authority. The authority responsible
          for us is the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI
          NRW), Kavalleriestraße 2–4, 40213 Düsseldorf, Germany,{' '}
          <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer" className={linkClass}>
            www.ldi.nrw.de
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}
