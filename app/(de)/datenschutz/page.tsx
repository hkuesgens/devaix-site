import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage, LegalSection, Placeholder, legalLinkClass as linkClass } from '@/components/legal-page'
import { languageAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Datenschutzerklärung',
  description: 'Datenschutzerklärung von DevAix Studio, Aachen: Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO.',
  alternates: { canonical: '/datenschutz', languages: languageAlternates('privacy') },
}

export default function DatenschutzPage() {
  return (
    <LegalPage locale="de" routeKey="privacy" title="Datenschutzerklärung">
      <LegalSection title="1. Verantwortlicher">
        <p>Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist:</p>
        <address className="not-italic">
          DevAix Studio, <Placeholder>Vor- und Nachname</Placeholder>
          <br />
          <Placeholder>Straße Hausnummer</Placeholder>, <Placeholder>PLZ</Placeholder> Aachen
          <br />
          E-Mail:{' '}
          <a href="mailto:hallo@devaix.com" className={linkClass}>
            hallo@devaix.com
          </a>
        </address>
        <p>
          Weitere Angaben finden Sie im{' '}
          <Link href="/impressum" className={linkClass}>
            Impressum
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Hosting">
        <p>
          Diese Website wird bei der Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA gehostet.
          Beim Aufruf der Website verarbeitet Vercel technisch notwendige Daten (z. B. IP-Adresse, Datum und
          Uhrzeit des Zugriffs, aufgerufene Seite, Browsertyp) in Server-Logfiles, um die Website
          auszuliefern und deren Sicherheit zu gewährleisten.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und
          stabilen Betrieb). Vercel ist unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich
          bestehen Standardvertragsklauseln der EU-Kommission.
        </p>
      </LegalSection>

      <LegalSection title="3. Reichweitenmessung mit Vercel Web Analytics">
        <p>
          Wir nutzen Vercel Web Analytics, um die Nutzung unserer Website in anonymisierter Form auszuwerten.
          Dabei werden keine Cookies gesetzt und keine Daten gespeichert, die eine Identifizierung einzelner
          Besucher ermöglichen. Besucher werden über einen täglich wechselnden Hash-Wert unterschieden.
        </p>
        <p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Verbesserung unseres Angebots).</p>
      </LegalSection>

      <LegalSection title="4. Schriftarten">
        <p>
          Die auf dieser Website verwendete Schriftart wird lokal von unserem Server ausgeliefert. Beim Aufruf
          der Seite wird keine Verbindung zu Servern von Google oder anderen Drittanbietern hergestellt.
        </p>
      </LegalSection>

      <LegalSection title="5. Kontaktaufnahme per E-Mail">
        <p>
          Wenn Sie uns per E-Mail kontaktieren, verarbeiten wir Ihre Angaben (z. B. Name, E-Mail-Adresse,
          Inhalt der Nachricht) ausschließlich zur Bearbeitung Ihrer Anfrage. Rechtsgrundlage ist Art. 6
          Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit einem Vertrag zusammenhängt, andernfalls Art. 6 Abs. 1
          lit. f DSGVO. Die Daten werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind und
          keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>
      </LegalSection>

      <LegalSection title="6. Links zu externen Websites">
        <p>
          Unsere Website enthält Links zu externen Angeboten, etwa zum Shopify App Store. Erst wenn Sie einen
          solchen Link anklicken, werden Daten an den jeweiligen Anbieter übermittelt. Für die
          Datenverarbeitung dort ist ausschließlich der jeweilige Anbieter verantwortlich.
        </p>
      </LegalSection>

      <LegalSection title="7. SSL-/TLS-Verschlüsselung">
        <p>
          Diese Website nutzt aus Sicherheitsgründen eine SSL-/TLS-Verschlüsselung. Eine verschlüsselte
          Verbindung erkennen Sie an „https://“ in der Adresszeile Ihres Browsers.
        </p>
      </LegalSection>

      <LegalSection title="8. Ihre Rechte">
        <p>Sie haben jederzeit das Recht auf:</p>
        <ul className="flex list-disc flex-col gap-1.5 pl-5">
          <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerspruch gegen die Verarbeitung auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
          <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
        </ul>
        <p>
          Wenden Sie sich dazu formlos an{' '}
          <a href="mailto:hallo@devaix.com" className={linkClass}>
            hallo@devaix.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="9. Beschwerderecht bei der Aufsichtsbehörde">
        <p>
          Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig für uns
          ist die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen,
          Kavalleriestraße 2–4, 40213 Düsseldorf,{' '}
          <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer" className={linkClass}>
            www.ldi.nrw.de
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  )
}
