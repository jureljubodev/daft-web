import type { Locale, SiteCopy } from '../types'

export const defaultLocale: Locale = 'en'

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  hr: 'Hrvatski',
}

export const siteContent: Record<Locale, SiteCopy> = {
  en: {
    languageLabel: 'Language',
    slogan: 'Cool Air. Clear Comfort.',
    brandTagline: 'AC Service',
    nav: {
      home: 'Home',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      badge: 'Trusted AC care for homes and businesses',
      title: 'DAFT AC Service',
      tagline: 'AC • Ventilation • Maintenance',
      slogan: 'Cool Air. Clear Comfort.',
      subtitle:
        'From emergency cooling fixes to planned maintenance, DAFT keeps your air clean, systems efficient, and spaces comfortable all year.',
      ctaPrimary: 'Book Service',
      ctaSecondary: 'See Services',
    },
    services: {
      heading: 'Cooling Services Built Around Reliability',
      intro:
        'Fast response, transparent recommendations, and certified workmanship for every unit we touch.',
      items: [
        {
          icon: '⚙️',
          title: 'Installation & Replacement',
          text: 'Right-sized systems, clean installation, and performance checks from day one.',
        },
        {
          icon: '🔧',
          title: 'Maintenance & Tune-Ups',
          text: 'Seasonal inspections and optimization that reduce energy waste and prevent failures.',
        },
        {
          icon: '🔍',
          title: 'Repair & Diagnostics',
          text: 'Accurate fault detection with practical repair plans to restore cooling quickly.',
        },
      ],
    },
    contact: {
      heading: 'Need AC Support Today?',
      intro: 'Tell us what is happening and we will schedule the right technician quickly.',
      formName: 'Full Name',
      formEmail: 'Email Address',
      formPhone: 'Phone Number',
      formMessage: 'Message',
      formSubmit: 'Send Request',
      successMessage: 'Thank you! We will get back to you soon.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      addressLabel: 'Service Area',
      action: 'Request a Call Back',
    },
    footer: {
      rights: 'All rights reserved.',
      policyLabels: {
        terms: 'Terms',
        privacy: 'Privacy',
        cookies: 'Cookies',
      },
    },
    cookie: {
      title: 'Cookie Settings',
      text: 'We use cookies to improve performance, remember your preferences, and understand traffic.',
      accept: 'Accept all',
      decline: 'Decline non-essential',
    },
    notFound: {
      heading: 'Page Not Found',
      text: 'The page you are looking for does not exist yet.',
      action: 'Back to Home',
    },
    policies: {
      terms: {
        title: 'Terms of Service',
        summary: 'These terms explain how DAFT AC Service provides website and service information.',
        points: [
          'Service details on this website are informational and may require confirmation before booking.',
          'Final scope, scheduling, and pricing are confirmed directly with the customer before work starts.',
          'Website use must remain lawful and must not interfere with platform performance or security.',
        ],
        fullText: 'By using this website, you agree to these terms. DAFT AC Service provides cooling and ventilation services in the Zagreb area. All estimates, quotations, and service descriptions are subject to on-site verification. Pricing and scheduling are confirmed only after direct communication with our team. We reserve the right to decline any service request that falls outside our scope of work. This website and all content are provided AS IS. DAFT AC Service is not liable for indirect or consequential damages related to website use.',
      },
      privacy: {
        title: 'Privacy Policy',
        summary: 'We collect only the data needed to reply to requests and provide customer support.',
        points: [
          'Contact details submitted by forms or email are used only for communication related to your request.',
          'We do not sell personal information to third parties.',
          'You may request access, correction, or deletion of your personal data at any time.',
        ],
        fullText: 'We are committed to protecting your privacy. When you submit a contact form or email us, we collect your name, email address, phone number, and message for the sole purpose of responding to your inquiry and providing service. This information is never shared with third parties, sold, or used for marketing purposes without your explicit consent. We retain this data only as long as necessary to fulfill your request. You have the right to request a copy of your data, request corrections, or request deletion at any time by contacting us directly. Our website uses industry-standard security measures to protect your information.',
      },
      cookies: {
        title: 'Cookie Policy',
        summary: 'Cookies help us improve usability and measure website performance.',
        points: [
          'Essential cookies support core functionality and cannot be disabled by default.',
          'Optional analytics cookies are used only with your consent preference.',
          'You can update cookie choices at any time from the cookie banner controls.',
        ],
        fullText: 'Cookies are small text files stored on your browser that help us provide a better experience. Essential cookies are required for the website to function properly, such as form processing and security. Analytics cookies (optional) help us understand how visitors use our site, which helps us improve content and services. We do not use cookies for tracking or behavioral advertising. You can refuse non-essential cookies, though some website features may be limited as a result. You can manage your cookie preferences at any time using the cookie banner at the bottom of the page.',
      },
    },
  },
  de: {
    languageLabel: 'Sprache',
    slogan: 'Kühle Luft. Klarer Komfort.',
    brandTagline: 'Klimaservice',
    nav: {
      home: 'Startseite',
      services: 'Leistungen',
      contact: 'Kontakt',
    },
    hero: {
      badge: 'Zuverlaessiger AC-Service fuer Privat- und Gewerbekunden',
      title: 'DAFT AC Service',
      tagline: 'Klimatechnik • Lueftung • Wartung',
      slogan: 'Kühle Luft. Klarer Komfort.',
      subtitle:
        'Von schnellen Notfallreparaturen bis zu geplanter Wartung sorgt DAFT das ganze Jahr fuer saubere Luft und stabile Leistung.',
      ctaPrimary: 'Service buchen',
      ctaSecondary: 'Leistungen ansehen',
    },
    services: {
      heading: 'Klimatechnik mit Fokus auf Zuverlaessigkeit',
      intro:
        'Schnelle Reaktion, klare Empfehlungen und fachgerechte Ausfuehrung bei jeder Anlage.',
      items: [
        {
          icon: '⚙️',
          title: 'Installation und Austausch',
          text: 'Passende Systeme, saubere Montage und Leistungspruefung von Anfang an.',
        },
        {
          icon: '🔧',
          title: 'Wartung und Inspektion',
          text: 'Saisonale Kontrollen zur Effizienzsteigerung und zur Vermeidung von Ausfaellen.',
        },
        {
          icon: '🔍',
          title: 'Reparatur und Diagnose',
          text: 'Praezise Fehleranalyse und nachvollziehbare Reparaturschritte fuer schnelle Ergebnisse.',
        },
      ],
    },
    contact: {
      heading: 'Brauchen Sie heute AC-Unterstuetzung?',
      intro: 'Beschreiben Sie kurz das Problem und wir koordinieren den passenden Techniker.',
      formName: 'Vollname',
      formEmail: 'E-Mail-Adresse',
      formPhone: 'Telefonnummer',
      formMessage: 'Nachricht',
      formSubmit: 'Anfrage senden',
      successMessage: 'Vielen Dank! Wir werden uns in Kürze bei Ihnen melden.',
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
      addressLabel: 'Einsatzgebiet',
      action: 'Rueckruf anfordern',
    },
    footer: {
      rights: 'Alle Rechte vorbehalten.',
      policyLabels: {
        terms: 'AGB',
        privacy: 'Datenschutz',
        cookies: 'Cookies',
      },
    },
    cookie: {
      title: 'Cookie-Einstellungen',
      text: 'Wir nutzen Cookies, um Leistung zu verbessern, Einstellungen zu speichern und Zugriffe zu analysieren.',
      accept: 'Alle akzeptieren',
      decline: 'Nur notwendige ablehnen',
    },
    notFound: {
      heading: 'Seite nicht gefunden',
      text: 'Die gesuchte Seite ist derzeit nicht verfuegbar.',
      action: 'Zur Startseite',
    },
    policies: {
      terms: {
        title: 'Allgemeine Geschaeftsbedingungen',
        summary: 'Diese Bedingungen beschreiben die Nutzung der Website und Serviceinformationen von DAFT AC Service.',
        points: [
          'Angaben auf dieser Website sind unverbindlich und werden vor Auftrag bestaetigt.',
          'Leistungsumfang, Termin und Preis werden vor Arbeitsbeginn individuell abgestimmt.',
          'Die Nutzung der Website darf Sicherheit und Verfuegbarkeit nicht beeintraechtigen.',
        ],
        fullText: 'Durch die Nutzung dieser Website stimmen Sie diesen Bedingungen zu. DAFT AC Service bietet Klima- und Lueftungsdienstleistungen im Raum Zagreb an. Alle Angebote und Dienstleistungsbeschreibungen sind Informationen und erfordern eine Bestätigung vor der Buchung. Preise und Termine werden erst nach direkter Kommunikation mit unserem Team bestaetigt. Wir behalten uns das Recht vor, Anfragen abzulehnen, die außerhalb unseres Leistungsbereichs liegen. Diese Website und alle Inhalte werden IM ISTZUSTAND bereitgestellt. DAFT AC Service haftet nicht fuer indirekte oder Folgeschaeden im Zusammenhang mit der Websitenutzung.',
      },
      privacy: {
        title: 'Datenschutzerklaerung',
        summary: 'Wir verarbeiten nur Daten, die fuer Rueckmeldung und Servicekommunikation erforderlich sind.',
        points: [
          'Kontaktdaten aus Formularen oder E-Mails werden nur fuer Ihre Anfrage verwendet.',
          'Personenbezogene Daten werden nicht an Dritte verkauft.',
          'Sie koennen Auskunft, Berichtigung oder Loeschung Ihrer Daten anfordern.',
        ],
        fullText: 'Wir sind verpflichtet, Ihre Privatsphäre zu schützen. Wenn Sie ein Kontaktformular einreichen oder uns eine E-Mail senden, erfassen wir Ihren Namen, Ihre E-Mail-Adresse, Telefonnummer und Nachricht ausschließlich zur Bearbeitung Ihrer Anfrage. Diese Daten werden niemals an Dritte weitergegeben, verkauft oder ohne Ihre ausdrückliche Zustimmung für Marketing verwendet. Wir speichern diese Daten nur so lange wie nötig. Sie haben jederzeit das Recht, eine Kopie Ihrer Daten anzufordern, Korrektionen zu beantragen oder Löschung zu verlangen.',
      },
      cookies: {
        title: 'Cookie-Richtlinie',
        summary: 'Cookies unterstuetzen Bedienbarkeit und helfen bei der Messung der Website-Qualitaet.',
        points: [
          'Notwendige Cookies sind fuer Kernfunktionen erforderlich.',
          'Optionale Analyse-Cookies werden nur nach Zustimmung verwendet.',
          'Ihre Cookie-Auswahl kann jederzeit erneut angepasst werden.',
        ],
        fullText: 'Cookies sind kleine Textdateien, die in Ihrem Browser gespeichert werden und uns helfen, ein besseres Erlebnis zu bieten. Notwendige Cookies sind erforderlich, damit die Website ordnungsgemäß funktioniert. Analyse-Cookies (optional) helfen uns zu verstehen, wie Besucher unsere Website nutzen. Wir verwenden keine Cookies für Tracking oder verhaltensbasierte Werbung. Sie können nicht erforderliche Cookies ablehnen, obwohl einige Website-Funktionen möglicherweise eingeschränkt sind.',
      },
    },
  },
  hr: {
    languageLabel: 'Jezik',
    slogan: 'Hladnija zrak. Jasniji komfor.',
    brandTagline: 'AC usluge',
    nav: {
      home: 'Pocetna',
      services: 'Usluge',
      contact: 'Kontakt',
    },
    hero: {
      badge: 'Pouzdani AC servis za domove i poslovne prostore',
      title: 'DAFT AC Service',
      tagline: 'Klimatizacija • Ventilacija • Održavanje',
      slogan: 'Hladnija zrak. Jasniji komfor.',
      subtitle:
        'Od hitnih popravaka do planiranog odrzavanja, DAFT osigurava cist zrak, ucinkovit sustav i ugodnu temperaturu tijekom cijele godine.',
      ctaPrimary: 'Rezerviraj servis',
      ctaSecondary: 'Pogledaj usluge',
    },
    services: {
      heading: 'Klima usluge usmjerene na pouzdanost',
      intro:
        'Brza reakcija, jasne preporuke i kvalitetna izvedba za svaki uredjaj koji odrzavamo.',
      items: [
        {
          icon: '⚙️',
          title: 'Ugradnja i zamjena',
          text: 'Pravilno dimenzionirani sustavi, cista montaza i testiranje performansi od prvog dana.',
        },
        {
          icon: '🔧',
          title: 'Odrzavanje i pregled',
          text: 'Sezonske provjere koje smanjuju potrosnju i sprjecavaju kvarove.',
        },
        {
          icon: '🔍',
          title: 'Popravak i dijagnostika',
          text: 'Precizna detekcija problema i jasan plan popravka za brzi povrat rada.',
        },
      ],
    },
    contact: {
      heading: 'Trebate AC podrsku danas?',
      intro: 'Opisite problem i brzo cemo organizirati odgovarajuceg tehnicara.',
      formName: 'Puno ime',
      formEmail: 'Email adresa',
      formPhone: 'Broj telefona',
      formMessage: 'Poruka',
      formSubmit: 'Posalji zahtjev',
      successMessage: 'Hvala! Uskoro cemo vam se javiti.',
      phoneLabel: 'Telefon',
      emailLabel: 'E-mail',
      addressLabel: 'Podrucje usluge',
      action: 'Zatrazi povratni poziv',
    },
    footer: {
      rights: 'Sva prava pridrzana.',
      policyLabels: {
        terms: 'Uvjeti',
        privacy: 'Privatnost',
        cookies: 'Kolacici',
      },
    },
    cookie: {
      title: 'Postavke kolacica',
      text: 'Koristimo kolacice za bolje performanse, pamcenje postavki i analizu prometa.',
      accept: 'Prihvati sve',
      decline: 'Odbij neobavezne',
    },
    notFound: {
      heading: 'Stranica nije pronadjena',
      text: 'Stranica koju trazite trenutno ne postoji.',
      action: 'Natrag na pocetnu',
    },
    policies: {
      terms: {
        title: 'Uvjeti koristenja',
        summary: 'Ovi uvjeti objasnjavaju kako DAFT AC Service pruza informacije i uslugu.',
        points: [
          'Informacije na web stranici su informativne i potvrduju se prije ugovaranja usluge.',
          'Opseg rada, termin i cijena definiraju se izravno s korisnikom prije pocetka rada.',
          'Koristenje stranice mora biti zakonito i ne smije ugrozavati sigurnost sustava.',
        ],
        fullText: 'Korišćenjem ove web stranice slažete se sa ovim uvjetima. DAFT AC Service pruža usluge klimatizacije i ventilacije u području Zagreba. Svi navedeni detalji su informativne prirode i zahtijevaju potvrdu prije rezervacije. Cijena i rok dogovore se tek nakon izravne komunikacije s našim timom. Zadržavamo pravo da odbijemo zahtjeve koji prelaze naš opseg rada. Ova web stranica i sav sadržaj pružaju se KAKVI JESU. DAFT AC Service nije odgovoran za indirektne štete vezane uz korištenje web stranice.',
      },
      privacy: {
        title: 'Pravila privatnosti',
        summary: 'Prikupljamo samo podatke potrebne za odgovor na upit i korisnicku podrsku.',
        points: [
          'Kontakt podaci iz obrazaca ili e-maila koriste se iskljucivo za vas upit.',
          'Ne prodajemo osobne podatke trecim stranama.',
          'Mozete zatraziti pristup, ispravak ili brisanje svojih osobnih podataka.',
        ],
        fullText: 'Posvećeni smo zaštiti vaše privatnosti. Kad poezvate obrazac ili nam pošaljete e-mail, prikupljamo vaše ime, e-mail, broj telefona i poruku isključivo u svrhu odgovora na vaš upit. Ovi podaci se nikada ne dijele s trećim stranama, ne prodaju se ili koriste za marketing bez vašeg jasnog pristanka. Podatke čuvamo samo dok je potrebno. Imati pravo zatražiti kopiju svojih podataka, zatražiti ispravke ili brisanje u bilo kojem trenutku.',
      },
      cookies: {
        title: 'Pravila kolacica',
        summary: 'Kolacici pomazu u boljem korisnickom iskustvu i mjerenju ucinkovitosti stranice.',
        points: [
          'Nuzni kolacici podrzavaju osnovne funkcije stranice.',
          'Opcionalni analiticki kolacici koriste se samo uz vas pristanak.',
          'Postavke kolacica mozete promijeniti u bilo kojem trenutku.',
        ],
        fullText: 'Kolačići su male tekstualne datoteke pohranjene u vašem pregledniku koja nam pomažu pružiti bolje iskustvo. Neophodni kolačići su potrebni da bi web stranica ispravno funkcionirala. Analitički kolačići (opcionalno) pomažu nam razumjeti kako posjetitelji koriste našu stranicu. Ne koristimo kolačiće za praćenje ili ponašajnu oglasu. Možete odbiti kolačiće koji nisu obavezni, premda neki dijelovi web stranice mogu biti ograničeni.',
      },
    },
  },
}
