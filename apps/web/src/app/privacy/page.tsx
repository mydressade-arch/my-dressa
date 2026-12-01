'use client'
import { useLangStore } from '@/store/lang.store'
import Link from 'next/link'

export default function PrivacyPage() {
  const { t } = useLangStore()

  const sections = [
    {
      title: t('1. Verantwortlicher', '1. Controller'),
      content: t(
        'Verantwortlicher im Sinne der DSGVO (soweit in dieser Datenschutzerklärung nicht anders angegeben):\n\nDildar Issa\nHermann-Albertz-Straße 58\n46049 Oberhausen\nE-Mail: mydressa2026@icloud.com',
        'Controller within the meaning of the GDPR (unless stated otherwise in this privacy policy):\n\nDildar Issa\nHermann-Albertz-Straße 58\n46049 Oberhausen, Germany\nEmail: mydressa2026@icloud.com'
      )
    },
    {
      title: t('2. Betrieb der App', '2. Operation of the App'),
      content: t(
        'Im Rahmen Ihrer Nutzung der App verarbeiten wir bestimmte Daten, die automatisch an uns übermittelt werden und für die funktionsgerechte Bereitstellung der App, deren Weiterentwicklung sowie die Vorbeugung und Beseitigung von Fehlfunktionen benötigt werden. Dazu können z. B. Geräte-ID, Betriebssystem, Zeitpunkt des Zugriffs und IP-Adresse gehören. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der Gewährleistung der Systemsicherheit einschließlich der Aufklärung von Missbrauch. Diese Daten werden nach höchstens 30 Tagen gelöscht, sofern sie nicht aufgrund eines sicherheitsrelevanten Vorfalls länger benötigt werden.',
        'When you use the app we process certain data that is transmitted to us automatically and is required for providing the app, developing it further and preventing or resolving malfunctions. This may include, for example, the device ID, operating system, time of access and IP address. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest lies in ensuring system security, including investigating misuse. This data is deleted after no more than 30 days, unless it is needed longer due to a security-relevant incident.'
      )
    },
    {
      title: t('3. Registrierung, Bestellungen & Kommunikation', '3. Registration, Orders & Communication'),
      content: t(
        'Bei Ihrer Registrierung oder bei Bestellungen verarbeiten wir personenbezogene Daten wie Name, Anschrift, E-Mail-Adresse, Geburtsdatum, selbst gewählten Benutzernamen und Zahlungsdaten, die wir zur Erfüllung des Vertragsverhältnisses oder zur Durchführung vorvertraglicher Maßnahmen benötigen. Diese Daten speichern wir so lange, wie es für die Vertragserfüllung (ggf. einschließlich des Kundenkontos), für Gewährleistungs- und Garantiepflichten oder im Hinblick auf gesetzliche Aufbewahrungsfristen erforderlich ist. Ihre Kommunikation mit anderen Nutzern über das plattformeigene Mitteilungssystem bleibt gespeichert, bis der letzte Teilnehmer sein Nutzerkonto löscht. Rechtsgrundlagen sind Art. 6 Abs. 1 lit. b und lit. c DSGVO.',
        'When you register or place orders we process personal data such as name, address, email address, date of birth, your chosen username and payment data, which we need to perform the contractual relationship or to carry out pre-contractual measures. We store this data for as long as it is required to perform the contract (including the customer account where applicable), for warranty and guarantee obligations, or with regard to statutory retention periods. Your communication with other users via the platform messaging system remains stored until the last participant deletes their user account. The legal bases are Art. 6(1)(b) and (c) GDPR.'
      )
    },
    {
      title: t('4. Bestellungen bei Anbietern auf der Plattform', '4. Orders from Providers on the Platform'),
      content: t(
        'Wenn Sie über die Plattform ein Produkt oder eine Dienstleistung bei einem Anbieter bestellen, geben Sie Ihre personenbezogenen Daten (z. B. Name, Anschrift, E-Mail-Adresse, Geburtsdatum, Benutzername, Zahlungsdaten) an den betreffenden Anbieter weiter. Dieser ist für die Verarbeitung zur Erfüllung seines Vertrags mit Ihnen verantwortlich; Einzelheiten können Sie der auf der Plattform hinterlegten Datenschutzerklärung des Anbieters entnehmen. Soweit wir diese Daten für die Erbringung unserer Plattformleistungen – einschließlich der Abrechnung mit den Anbietern – verarbeiten, sind wir verantwortlich.',
        'When you order a product or service from a provider via the platform, you pass your personal data (e.g. name, address, email address, date of birth, username, payment data) to the relevant provider. That provider is responsible for processing it to perform its contract with you; details can be found in the provider’s privacy policy available on the platform. Insofar as we process this data to deliver our platform services – including settlement with the providers – we are the controller.'
      )
    },
    {
      title: t('5. Cookies', '5. Cookies'),
      content: t(
        'Cookies sind kleine Textdateien, die auf Ihrem Gerät gespeichert werden und die Nutzung der Website erleichtern oder bestimmte Funktionen erst ermöglichen. Soweit dabei personenbezogene Daten verarbeitet werden, erfolgt dies gemäß Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung), lit. a (Einwilligung) oder lit. f (berechtigte Interessen). Persistente Cookies werden für bis zu zwei Jahre gespeichert. Sie können eine erteilte Einwilligung jederzeit widerrufen bzw. der Verarbeitung widersprechen, indem Sie Cookies in den Einstellungen Ihres Browsers löschen oder deren Speicherung von Ihrer Zustimmung abhängig machen. Bei Ablehnung von Cookies stehen Ihnen bestimmte Funktionen möglicherweise nicht zur Verfügung.',
        'Cookies are small text files stored on your device that make using the website easier or enable certain functions in the first place. Where personal data is processed in this context, it is done pursuant to Art. 6(1)(b) GDPR (performance of a contract), (a) (consent) or (f) (legitimate interests). Persistent cookies are stored for up to two years. You can withdraw any consent given at any time or object to the processing by deleting cookies in your browser settings or making their storage subject to your consent. If you reject cookies, certain functions may not be available to you.'
      )
    },
    {
      title: t('6. E-Mail-Versand (Brevo)', '6. Email Delivery (Brevo)'),
      content: t(
        'Für unseren E-Mail-Versand nutzen wir den Dienst Brevo der Brevo GmbH, Köpenicker Straße 126, 10179 Berlin. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO (Einwilligung) bzw. lit. f (berechtigte Interessen). Laut Datenschutzerklärung von Brevo können personenbezogene Daten auch in Länder ohne angemessenes Datenschutzniveau (z. B. USA, Indien) übermittelt werden; ein angemessenes Schutzniveau wird durch den EU-U.S. Data Privacy Framework bzw. EU-Standardvertragsklauseln sichergestellt. Weitere Informationen: https://de.brevo.com/legal/privacypolicy/',
        'For sending emails we use the service Brevo provided by Brevo GmbH, Köpenicker Straße 126, 10179 Berlin, Germany. The legal basis is Art. 6(1)(a) GDPR (consent) or (f) (legitimate interests). According to Brevo’s privacy policy, personal data may also be transferred to countries without an adequate level of data protection (e.g. the USA, India); an adequate level of protection is ensured via the EU-U.S. Data Privacy Framework or EU standard contractual clauses. More information: https://de.brevo.com/legal/privacypolicy/'
      )
    },
    {
      title: t('7. Ihre Rechte (DSGVO)', '7. Your Rights (GDPR)'),
      content: t(
        'Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch (Art. 21) nach der DSGVO. Außerdem haben Sie das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren: Berliner Beauftragte für Datenschutz und Informationsfreiheit, Alt-Moabit 59-61, 10555 Berlin.',
        'You have the right to access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and objection (Art. 21) under the GDPR. You also have the right to lodge a complaint with the competent supervisory authority: Berliner Beauftragte für Datenschutz und Informationsfreiheit, Alt-Moabit 59-61, 10555 Berlin, Germany.'
      )
    },
    {
      title: t('8. Weitergabe Ihrer Daten & Drittländer', '8. Data Sharing & Third Countries'),
      content: t(
        'Wir übermitteln personenbezogene Daten an folgende Empfänger, teilweise in Drittländer außerhalb des EWR:\n\n• Stripe (Zahlungsdienstleister): kann Daten an Server weltweit übermitteln. Übermittlungen in die USA stützt Stripe auf den EU-U.S. Data Privacy Framework, Übermittlungen in Länder ohne angemessenes Schutzniveau auf die EU-Standardvertragsklauseln. Datenschutz: https://stripe.com/de/privacy\n\n• Cloudflare Inc., San Francisco, USA (Content Delivery Network): zur Verbesserung der Ladezeiten; dabei werden u. a. IP-Adressen und Traffic-Daten an Cloudflare übermittelt. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO; USA-Übermittlung via EU-U.S. Data Privacy Framework, hilfsweise Standardvertragsklauseln. Datenschutz: https://www.cloudflare.com/de-de/privacypolicy/\n\n• Railway (Hosting), 548 Market St PMB 68956, San Francisco, CA 94104, USA: Hosting der Anwendung; dabei können insbesondere IP-Adressen und Systemlogs in die USA und weitere Drittländer übermittelt werden. Grundlage: Zertifizierung nach dem EU-U.S. Data Privacy Framework sowie EU-Standardvertragsklauseln.',
        'We transfer personal data to the following recipients, in part to third countries outside the EEA:\n\n• Stripe (payment provider): may transfer data to servers worldwide. Stripe bases transfers to the USA on the EU-U.S. Data Privacy Framework and transfers to countries without an adequate level of protection on the EU standard contractual clauses. Privacy: https://stripe.com/de/privacy\n\n• Cloudflare Inc., San Francisco, USA (content delivery network): to improve loading times; in doing so, IP addresses and traffic data, among others, are transmitted to Cloudflare. Legal basis: Art. 6(1)(b) GDPR; transfers to the USA via the EU-U.S. Data Privacy Framework, subsidiarily standard contractual clauses. Privacy: https://www.cloudflare.com/de-de/privacypolicy/\n\n• Railway (hosting), 548 Market St PMB 68956, San Francisco, CA 94104, USA: hosting of the application; in particular IP addresses and system logs may be transferred to the USA and other third countries. Basis: certification under the EU-U.S. Data Privacy Framework and EU standard contractual clauses.'
      )
    },
  ]

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(32px,5vw,60px) clamp(16px,4vw,40px)' }}>
      <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9E896A', marginBottom: 12 }}>My Dressa</p>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px,4vw,40px)', fontWeight: 700, color: '#1c1b1b', marginBottom: 8 }}>
        {t('Datenschutzerklärung', 'Privacy Policy')}
      </h1>
      <p style={{ fontSize: 13, color: '#9e9e9b', marginBottom: 48 }}>
        {t('Gemäß DSGVO (EU) 2016/679 · Stand: Dezember 2026', 'According to GDPR (EU) 2016/679 · Updated: December 2026')}
      </p>

      {sections.map((section, i) => (
        <div key={i} style={{ marginBottom: 36, paddingBottom: 36, borderBottom: i < sections.length - 1 ? '1px solid #f1edec' : 'none' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: '#1c1b1b', marginBottom: 12 }}>
            {section.title}
          </h2>
          <p style={{ fontSize: 14, color: '#5e5e5b', lineHeight: 1.85, whiteSpace: 'pre-line' }}>{section.content}</p>
        </div>
      ))}

      <div style={{ background: '#fdf8f8', border: '1px solid #e8e3e1', padding: '20px 24px', marginTop: 16, marginBottom: 32 }}>
        <p style={{ fontSize: 13, color: '#5e5e5b', lineHeight: 1.7, margin: 0 }}>
          {t('Datenschutzanfragen an:', 'Privacy inquiries to:')}
          {' '}<a href="mailto:mydressa2026@icloud.com" style={{ color: '#9E896A' }}>mydressa2026@icloud.com</a>
        </p>
      </div>

      <div style={{ display: 'flex', gap: 16 }}>
        <Link href="/impressum" style={{ fontSize: 12, color: '#9e9e9b', textDecoration: 'none' }}>{t('Impressum', 'Legal Notice')}</Link>
        <Link href="/terms" style={{ fontSize: 12, color: '#9e9e9b', textDecoration: 'none' }}>{t('AGB', 'Terms')}</Link>
        <Link href="/" style={{ fontSize: 12, color: '#9E896A', textDecoration: 'none' }}>← {t('Startseite', 'Home')}</Link>
      </div>
    </div>
  )
}