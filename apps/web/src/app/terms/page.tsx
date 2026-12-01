'use client';
import { useLangStore } from '@/store/lang.store';
import Link from 'next/link';

export default function TermsPage() {
  const { t } = useLangStore();

  const sections = [
    {
      title: t('Betreiber & Hinweis', 'Operator & Note'),
      content: t(
        'Betreiber der MyDressa-Plattform: Dildar Issa, Hermann-Albertz-Straße 58, 46049 Oberhausen. Teil A gilt für die Anmietung und den Kauf von Produkten, Teil B für die Vermietung und den Verkauf durch Anbieter. Verbindlich ist die deutsche Fassung; die englische Übersetzung dient nur der Information.',
        'Operator of the MyDressa platform: Dildar Issa, Hermann-Albertz-Straße 58, 46049 Oberhausen, Germany. Part A applies to renting and buying products, Part B to letting and selling by providers. The German version is legally binding; the English translation is for information only.',
      ),
    },

    // ───────────── TEIL A ─────────────
    {
      title: t(
        'Teil A · 1. Betreiber und Anwendungsbereich',
        'Part A · 1. Operator and Scope',
      ),
      content: t(
        'Die MyDressa-App („Plattform“) wird von Dildar Issa, Hermann-Albertz-Straße 58, 46049 Oberhausen betrieben („wir“ / „uns“). Dieser Abschnitt A gilt für die Nutzung der Plattform zur Anmietung und zum Kauf von Produkten. Abweichende oder darüber hinausgehende Geschäftsbedingungen des Kunden werden nicht Vertragsinhalt.',
        'The MyDressa app (the “platform”) is operated by Dildar Issa, Hermann-Albertz-Straße 58, 46049 Oberhausen, Germany (“we” / “us”). This Part A applies to using the platform to rent and buy products. Deviating or additional terms of the customer do not become part of the contract.',
      ),
    },
    {
      title: t(
        'Teil A · 2. Vertragsbeziehungen auf der Plattform',
        'Part A · 2. Contractual Relationships',
      ),
      content: t(
        'Auf der Plattform können Nutzer Produkte dritter Anbieter kaufen oder anmieten. Den Vertrag über ein Produkt schließt der Nutzer in der Regel nicht mit uns, sondern mit dem jeweiligen Anbieter. Für diesen Vertrag gelten ggf. die AGB des Anbieters, sofern sie wirksam einbezogen werden.',
        'On the platform, users can buy or rent products from third-party providers. The contract for a product is generally concluded not with us but with the respective provider. The provider’s terms may apply to that contract if validly incorporated.',
      ),
    },
    {
      title: t(
        'Teil A · 3. Vertragsschluss zwischen Nutzer und Anbieter',
        'Part A · 3. Contract between User and Provider',
      ),
      content: t(
        'Die Präsentation der Produkte stellt noch kein Angebot dar. Erst mit Absenden einer Bestellung oder Anmietungsanfrage gibt der Nutzer ein Angebot ab. Der Vertrag kommt zustande, sobald der Anbieter das Angebot innerhalb angemessener Frist annimmt (z. B. per Nachricht, E-Mail oder durch Zusendung/Bereitstellung des Produkts). Die Vertragsdaten werden auf der Plattform gespeichert; sie können über die Druck-/Speicherfunktion des Browsers gesichert werden. Vertragssprache ist Deutsch.',
        'The presentation of products does not yet constitute an offer. Only by submitting an order or rental request does the user make an offer. The contract is concluded once the provider accepts the offer within a reasonable period (e.g. by message, email, or by sending/providing the product). Contract data is stored on the platform and can be saved via the browser’s print/save function. The contract language is German.',
      ),
    },
    {
      title: t(
        'Teil A · 4. Ausschluss des Widerrufsrechts',
        'Part A · 4. Exclusion of the Right of Withdrawal',
      ),
      content: t(
        'Hinweis zum Verbraucher-Widerrufsrecht gegenüber einem Anbieter: Das Widerrufsrecht besteht nach § 312g Abs. 2 BGB u. a. nicht bei Verträgen über Dienstleistungen im Zusammenhang mit Freizeitbetätigungen sowie bestimmten weiteren Leistungen, wenn für die Erbringung ein spezifischer Termin oder Zeitraum vorgesehen ist, soweit nichts anderes vereinbart wurde.',
        'Note on the consumer right of withdrawal vis-à-vis a provider: under § 312g(2) German Civil Code (BGB), the right of withdrawal does not exist, among others, for contracts on services relating to leisure activities and certain other services if a specific date or period is provided for performance, unless otherwise agreed.',
      ),
    },
    {
      title: t(
        'Teil A · 5. Nutzungsvertrag mit uns',
        'Part A · 5. Platform Usage Agreement with Us',
      ),
      content: t(
        'Die Bereitstellung der App ist noch kein verbindliches Angebot auf einen Nutzungsvertrag. Der Nutzer gibt sein Angebot mit Übermittlung des Registrierungsgesuchs ab; wir nehmen es durch die Registrierungsbestätigung per E-Mail an. Wir speichern die Registrierungsdaten und diese AGB; sie können über die Browserfunktion gesichert werden. Vertragssprache ist Deutsch.',
        'Providing the app is not yet a binding offer for a usage agreement. The user makes an offer by submitting the registration request; we accept it via the registration confirmation by email. We store the registration data and these terms; they can be saved via the browser function. The contract language is German.',
      ),
    },
    {
      title: t('Teil A · 6. Nutzerkonto', 'Part A · 6. User Account'),
      content: t(
        'Bei der Registrierung sind richtige und vollständige Angaben zu machen; Daten Dritter dürfen ohne deren Einwilligung nicht verwendet werden. Sie sind verpflichtet, Ihre Zugangsdaten vertraulich zu behandeln, Dritten nicht zugänglich zu machen und uns bei Verlust oder unbefugter Nutzung unverzüglich zu informieren.',
        'When registering, you must provide accurate and complete information; third-party data may not be used without consent. You must keep your access credentials confidential, not make them accessible to third parties, and inform us immediately in case of loss or unauthorized use.',
      ),
    },
    {
      title: t(
        'Teil A · 7. Zahlung und Rechnungsstellung',
        'Part A · 7. Payment and Invoicing',
      ),
      content: t(
        'Die Zahlung für den Kauf oder die Anmietung leistet der Nutzer über die Plattform direkt an den Anbieter. Die Rechnung erhält der Nutzer ebenfalls direkt vom Anbieter.',
        'The user pays for the purchase or rental via the platform directly to the provider. The user also receives the invoice directly from the provider.',
      ),
    },
    {
      title: t(
        'Teil A · 8. Maßgaben für die Anmietung',
        'Part A · 8. Rental Terms',
      ),
      content: t(
        'Mietdauer: Die Anmietung erfolgt für eine befristete Mietdauer (7 Tage). Verlängerung: Der Mieter kann vor Ablauf der Mietdauer um den Zeitraum der ursprünglichen Mietdauer verlängern, wenn sich die Mietsache noch beim Mieter befindet und keine Folgebuchung besteht; es gilt der ursprüngliche Mietpreis, die Kautionsvereinbarung gilt fort. Kaution: Der Anbieter erstattet die Kaution nach Rückgabe; bei Beschädigung vertreten wir den Anbieter gegenüber dem Mieter in der Frage, ob und in welcher Höhe die Kaution erstattet wird. Verspätete Rückgabe: Für die Dauer der Vorenthaltung gilt ein um 15 % erhöhter Mietpreis (§ 546a BGB), wie auf der Plattform vorgesehen.',
        'Rental period: rentals are for a fixed period (7 days). Extension: before the period ends, the renter may extend by the length of the original period if the item is still with the renter and no follow-up booking exists; the original rental price applies and the deposit agreement continues. Deposit: the provider refunds the deposit after return; in case of damage, we represent the provider vis-à-vis the renter regarding whether and to what extent the deposit is refunded. Late return: for the duration of the delay, a rental price increased by 15 % applies (§ 546a BGB), as provided on the platform.',
      ),
    },
    {
      title: t(
        'Teil A · 9. Anforderungen an Nutzerbeiträge',
        'Part A · 9. Requirements for User Content',
      ),
      content: t(
        'Es dürfen nur rechtmäßige Nutzerbeiträge (Mitteilungen, Bewertungen o. ä.) kommuniziert werden. Sie dürfen keine Rechte Dritter verletzen und keine gewaltverherrlichenden, sexuell anstößigen, diskriminierenden, beleidigenden, rassistischen, verleumderischen oder sonst rechts- oder sittenwidrigen Inhalte enthalten. Bewertungen dürfen keine unwahren Tatsachenbehauptungen oder Schmähkritik enthalten.',
        'Only lawful user content (messages, reviews, etc.) may be communicated. It must not infringe third-party rights and must not contain content glorifying violence, sexually offensive, discriminatory, insulting, racist, defamatory or otherwise unlawful or immoral material. Reviews must not contain untrue factual claims or abusive criticism.',
      ),
    },
    {
      title: t(
        'Teil A · 10. Sperrung von Nutzerbeiträgen',
        'Part A · 10. Blocking of User Content',
      ),
      content: t(
        'Wir sind berechtigt, Nutzerbeiträge jederzeit zu sperren und/oder zu löschen, sofern Ihr Recht auf freie Meinungsäußerung nicht entgegensteht.',
        'We are entitled to block and/or delete user content at any time, provided your right to freedom of expression does not conflict.',
      ),
    },
    {
      title: t('Teil A · 11. Kündigung', 'Part A · 11. Termination'),
      content: t(
        'Jede Partei ist berechtigt, den Vertrag zur Nutzung der Plattform jederzeit unter Einhaltung einer Frist von 14 Tagen zu kündigen.',
        'Either party may terminate the platform usage agreement at any time with a notice period of 14 days.',
      ),
    },
    {
      title: t(
        'Teil A · 12. Gewährleistung der Anbieter',
        'Part A · 12. Provider Warranty',
      ),
      content: t(
        'Die Gewährleistungsverpflichtungen der Anbieter richten sich nach den gesetzlichen Bestimmungen, soweit in wirksam einbezogenen AGB des Anbieters nicht zulässigerweise etwas anderes geregelt ist.',
        'Providers’ warranty obligations are governed by statutory provisions, unless something different is permissibly agreed in the provider’s validly incorporated terms.',
      ),
    },
    {
      title: t('Teil A · 13. Haftung', 'Part A · 13. Liability'),
      content: t(
        'Bei Vorsatz und grober Fahrlässigkeit sowie bei schuldhafter Verletzung von Leben, Körper oder Gesundheit haften wir nach den gesetzlichen Bestimmungen. Bei einfacher Fahrlässigkeit haften wir für Sach- und Vermögensschäden nur bei Verletzung einer wesentlichen Vertragspflicht und begrenzt auf den vertragstypischen, vorhersehbaren Schaden. Im Übrigen ist die Haftung ausgeschlossen. Diese Beschränkungen gelten auch zugunsten unserer Erfüllungsgehilfen; die Haftung nach dem Produkthaftungsgesetz und aus Garantien bleibt unberührt.',
        'For intent and gross negligence, and for culpable injury to life, body or health, we are liable under statutory provisions. For slight negligence, we are liable for property and financial loss only upon breach of an essential contractual obligation and limited to the foreseeable loss typical for the contract. Otherwise liability is excluded. These limitations also apply in favor of our vicarious agents; liability under the Product Liability Act and from guarantees remains unaffected.',
      ),
    },
    {
      title: t(
        'Teil A · 14. Anwendbares Recht, Gerichtsstand',
        'Part A · 14. Governing Law, Jurisdiction',
      ),
      content: t(
        'Es gilt deutsches Recht. Gegenüber Verbrauchern gilt dies nur, soweit zwingende Schutzvorschriften ihres Wohnsitzstaates nicht eingeschränkt werden. Gerichtsstand gegenüber Kaufleuten und juristischen Personen des öffentlichen Rechts ist unser Unternehmenssitz; wir dürfen jedoch auch am Sitz des Kunden klagen.',
        'German law applies. Vis-à-vis consumers this applies only insofar as mandatory protective provisions of their country of residence are not restricted. The place of jurisdiction for merchants and public-law entities is our registered office; however, we may also sue at the customer’s domicile.',
      ),
    },

    // ───────────── TEIL B ─────────────
    {
      title: t(
        'Teil B · 1. Betreiber und Anwendungsbereich',
        'Part B · 1. Operator and Scope',
      ),
      content: t(
        'Die MyDressa-App („Plattform“) wird von Dildar Issa, Hermann-Albertz-Straße 58, 46049 Oberhausen betrieben. Dieser Abschnitt B gilt für die Nutzung der Plattform zur (Online-)Vermietung und zum (Online-)Verkauf von Produkten durch Anbieter. Abweichende Bedingungen des Kunden werden nicht Vertragsinhalt.',
        'The MyDressa app (the “platform”) is operated by Dildar Issa, Hermann-Albertz-Straße 58, 46049 Oberhausen, Germany. This Part B applies to using the platform for the (online) letting and (online) selling of products by providers. Deviating terms of the customer do not become part of the contract.',
      ),
    },
    {
      title: t(
        'Teil B · 2. Vertragsbeziehungen auf der Plattform',
        'Part B · 2. Contractual Relationships',
      ),
      content: t(
        'Nutzer können Produkte von Anbietern kaufen oder anmieten, die von diesen beworben, verkauft oder vermietet werden. Den Vertrag über ein Produkt schließt der Nutzer in der Regel mit dem Anbieter, nicht mit uns. Anbieter können ihre eigenen AGB auf der Plattform bereitstellen.',
        'Users can buy or rent products from providers that are advertised, sold or let by them. The contract for a product is generally concluded between the user and the provider, not with us. Providers may make their own terms available on the platform.',
      ),
    },
    {
      title: t('Teil B · 3. Nutzerkonto', 'Part B · 3. User Account'),
      content: t(
        'Bei der Registrierung sind richtige und vollständige Angaben zu machen; Daten Dritter dürfen ohne deren Einwilligung nicht verwendet werden. Zugangsdaten sind vertraulich zu behandeln; Verlust oder unbefugte Nutzung ist uns unverzüglich mitzuteilen.',
        'When registering, provide accurate and complete information; third-party data may not be used without consent. Keep access credentials confidential; report loss or unauthorized use to us immediately.',
      ),
    },
    {
      title: t(
        'Teil B · 4. Nutzungsvertrag über die Plattform',
        'Part B · 4. Platform Usage Agreement',
      ),
      content: t(
        'Die Bereitstellung der App ist noch kein verbindliches Angebot. Der Anbieter gibt sein Angebot mit Übermittlung des Registrierungsgesuchs bzw. der Bestellung ab; wir nehmen es durch die Registrierungs-/Bestellbestätigung per E-Mail an. Wir speichern Registrierungs-/Bestelldaten und diese AGB. Vertragssprache ist Deutsch.',
        'Providing the app is not yet a binding offer. The provider makes an offer by submitting the registration request or order; we accept it via the registration/order confirmation by email. We store registration/order data and these terms. The contract language is German.',
      ),
    },
    {
      title: t(
        'Teil B · 5. Nutzung der Plattform als Anbieter',
        'Part B · 5. Using the Platform as a Provider',
      ),
      content: t(
        'Anbieter können die Präsentation ihrer Produkte sowie deren Vermietung oder Verkauf in einem selbst administrierten Bereich gestalten.',
        'Providers can design the presentation of their products as well as their letting or sale in a self-administered area.',
      ),
    },
    {
      title: t(
        'Teil B · 6. Vorgaben für die Vermietung',
        'Part B · 6. Rules for Letting',
      ),
      content: t(
        'Mietdauer: befristete Mietdauer (7 Tage). Verlängerung: Der Anbieter ermöglicht dem Mieter die Verlängerung um den Zeitraum der ursprünglichen Mietdauer, wenn sich die Mietsache noch beim Mieter befindet und keine Folgebuchung besteht; es gilt der ursprüngliche Mietpreis, die Kaution gilt fort. Verspätete Rückgabe: um 15 % erhöhter Mietpreis (§ 546a BGB). Kaution: Der Anbieter erstattet die Kaution nach Rückgabe. Will der Anbieter wegen Beschädigung einbehalten, informiert er uns umgehend mit Nachweisen. Der Anbieter ermächtigt uns bereits bei der Registrierung, nach billigem Ermessen (§ 315 BGB) über Höhe und Erstattung der Kaution zu entscheiden und dies dem Mieter im Namen des Anbieters mitzuteilen bzw. einen angemessenen Betrag auszuhandeln.',
        'Rental period: fixed period (7 days). Extension: the provider allows the renter to extend by the length of the original period if the item is still with the renter and no follow-up booking exists; the original price applies and the deposit continues. Late return: rental price increased by 15 % (§ 546a BGB). Deposit: the provider refunds the deposit after return. If the provider wishes to retain it due to damage, they inform us immediately with evidence. Upon registration the provider already authorizes us to decide, at our reasonable discretion (§ 315 BGB), on the amount and refund of the deposit and to communicate this to the renter on the provider’s behalf or to negotiate a reasonable amount.',
      ),
    },
    {
      title: t('Teil B · 7. Vergütung', 'Part B · 7. Remuneration'),
      content: t(
        'Für die Nutzung der Plattform als Anbieter berechnen wir eine Gebühr (Provision). Höhe, Fälligkeit und Zahlungsmethode ergeben sich aus unserer Preisaufstellung. Rechnungen stellen wir per E-Mail.',
        'For using the platform as a provider, we charge a fee (commission). Amount, due date and payment method follow from our price list. We issue invoices by email.',
      ),
    },
    {
      title: t(
        'Teil B · 8. Präsentation der Angebote',
        'Part B · 8. Presentation of Offers',
      ),
      content: t(
        'Impressumspflicht: Produktpräsentationen müssen ein Impressum nach § 5 DDG enthalten (ausreichend ist ein deutlich erkennbarer Link). Einhaltung geltender Gesetze: Anbieter müssen u. a. Informationspflichten im elektronischen Geschäftsverkehr und Fernabsatz, Preisangabenverordnung, UWG sowie Produktsicherheits- und Textilkennzeichnungsvorgaben einhalten. Keine Verletzung von Rechten Dritter: Präsentationen dürfen keine Schutz-, Urheber-, Namens-, Kennzeichen-, Datenschutz- oder Persönlichkeitsrechte Dritter verletzen.',
        'Legal-notice obligation: product presentations must contain a legal notice under § 5 DDG (a clearly recognizable link suffices). Compliance with applicable law: providers must observe, among others, information duties in e-commerce and distance selling, the Price Indication Ordinance, the Act against Unfair Competition (UWG), and product-safety and textile-labeling requirements. No infringement of third-party rights: presentations must not infringe any intellectual-property, copyright, name, trademark, data-protection or personality rights of third parties.',
      ),
    },
    {
      title: t(
        'Teil B · 9. Sperrung von Produktpräsentationen',
        'Part B · 9. Blocking of Product Presentations',
      ),
      content: t(
        'Wir dürfen Produktpräsentationen sofort sperren, wenn Anhaltspunkte für Rechtswidrigkeit oder Rechtsverletzung vorliegen (z. B. wenn Dritte entsprechende Maßnahmen ergreifen). Die Sperrung wird aufgehoben, sobald der Verdacht ausgeräumt ist. Wir unterrichten den Anbieter unverzüglich und setzen eine angemessene Frist zur Ausräumung; nach fruchtlosem Ablauf steht uns ein sofortiges Kündigungsrecht zu.',
        'We may immediately block product presentations if there are indications of unlawfulness or infringement (e.g. if third parties take corresponding measures). The block is lifted once the suspicion is dispelled. We inform the provider without delay and set a reasonable deadline to remedy; after it expires unsuccessfully, we have an immediate right of termination.',
      ),
    },
    {
      title: t('Teil B · 10. Kündigung', 'Part B · 10. Termination'),
      content: t(
        'Jede Partei kann den Vertrag zur Nutzung der Plattform zum Ende des Kalendermonats kündigen. Bei Kündigung unsererseits gilt eine Frist von 14 Tagen.',
        'Either party may terminate the platform usage agreement at the end of the calendar month. For termination by us, a 14-day notice period applies.',
      ),
    },
    {
      title: t(
        'Teil B · 11. Ranking von Produktpräsentationen',
        'Part B · 11. Ranking of Product Presentations',
      ),
      content: t(
        'Die Reihenfolge der Produktpräsentationen kann u. a. nach Relevanz, Aktualität, Vollständigkeit der Angaben und Nutzerinteraktionen erfolgen. Entgeltliche Bevorzugungen werden kenntlich gemacht. Ein Anspruch auf eine bestimmte Platzierung oder Sichtbarkeit besteht nicht.',
        'The order of product presentations may be based, among other things, on relevance, recency, completeness of information and user interactions. Paid prioritizations are marked as such. There is no entitlement to a particular placement or visibility.',
      ),
    },
    {
      title: t('Teil B · 12. Haftung', 'Part B · 12. Liability'),
      content: t(
        'Bei Vorsatz und grober Fahrlässigkeit sowie bei schuldhafter Verletzung von Leben, Körper oder Gesundheit haften wir nach den gesetzlichen Bestimmungen. Bei einfacher Fahrlässigkeit haften wir für Sach- und Vermögensschäden nur bei Verletzung einer wesentlichen Vertragspflicht und begrenzt auf den vertragstypischen, vorhersehbaren Schaden. Im Übrigen ist die Haftung ausgeschlossen. Die Beschränkungen gelten auch zugunsten unserer Erfüllungsgehilfen; die Haftung nach dem Produkthaftungsgesetz und aus Garantien bleibt unberührt.',
        'For intent and gross negligence, and for culpable injury to life, body or health, we are liable under statutory provisions. For slight negligence, we are liable for property and financial loss only upon breach of an essential contractual obligation and limited to the foreseeable loss typical for the contract. Otherwise liability is excluded. The limitations also apply in favor of our vicarious agents; liability under the Product Liability Act and from guarantees remains unaffected.',
      ),
    },
    {
      title: t(
        'Teil B · 13. Anwendbares Recht, Gerichtsstand',
        'Part B · 13. Governing Law, Jurisdiction',
      ),
      content: t(
        'Es gilt deutsches Recht. Gegenüber Verbrauchern gilt dies nur, soweit zwingende Schutzvorschriften ihres Wohnsitzstaates nicht eingeschränkt werden. Gerichtsstand gegenüber Kaufleuten und juristischen Personen des öffentlichen Rechts ist unser Unternehmenssitz; wir dürfen jedoch auch am Sitz des Kunden klagen.',
        'German law applies. Vis-à-vis consumers this applies only insofar as mandatory protective provisions of their country of residence are not restricted. The place of jurisdiction for merchants and public-law entities is our registered office; however, we may also sue at the customer’s domicile.',
      ),
    },
  ];

  return (
    <div
      style={{
        maxWidth: 800,
        margin: '0 auto',
        padding: 'clamp(32px,5vw,60px) clamp(16px,4vw,40px)',
      }}
    >
      <p
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: '#9E896A',
          marginBottom: 12,
        }}
      >
        My Dressa
      </p>
      <h1
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(28px,4vw,44px)',
          fontWeight: 700,
          color: '#1c1b1b',
          marginBottom: 8,
        }}
      >
        {t('Allgemeine Geschäftsbedingungen', 'Terms & Conditions')}
      </h1>
      <p style={{ fontSize: 13, color: '#9e9e9b', marginBottom: 48 }}>
        {t('Stand: Dezember 2026', 'Last updated: December 2026')}
      </p>

      {sections.map((section, i) => (
        <div
          key={i}
          style={{
            marginBottom: 36,
            paddingBottom: 36,
            borderBottom:
              i < sections.length - 1 ? '1px solid #f1edec' : 'none',
          }}
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20,
              fontWeight: 600,
              color: '#1c1b1b',
              marginBottom: 12,
            }}
          >
            {section.title}
          </h2>
          <p
            style={{
              fontSize: 14,
              color: '#5e5e5b',
              lineHeight: 1.8,
              whiteSpace: 'pre-line',
            }}
          >
            {section.content}
          </p>
        </div>
      ))}

      <div
        style={{
          background: '#fdf8f8',
          border: '1px solid #e8e3e1',
          padding: '24px 28px',
          marginTop: 16,
        }}
      >
        <p
          style={{ fontSize: 13, color: '#5e5e5b', lineHeight: 1.7, margin: 0 }}
        >
          {t(
            'Bei Fragen zu diesen AGB wenden Sie sich bitte an uns:',
            'For questions about these Terms, please contact us:',
          )}{' '}
          <a href="mailto:mydressa2026@icloud.com" style={{ color: '#9E896A' }}>
            mydressa2026@icloud.com
          </a>
        </p>
      </div>

      <div style={{ marginTop: 32, display: 'flex', gap: 16 }}>
        <Link
          href="/privacy"
          style={{ fontSize: 12, color: '#9e9e9b', textDecoration: 'none' }}
        >
          {t('Datenschutz', 'Privacy Policy')}
        </Link>
        <Link
          href="/"
          style={{ fontSize: 12, color: '#9E896A', textDecoration: 'none' }}
        >
          ← {t('Zurück zur Startseite', 'Back to Home')}
        </Link>
      </div>
    </div>
  );
}
