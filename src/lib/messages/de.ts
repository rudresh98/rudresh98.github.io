import type { Messages } from "./en";

export const de: Messages = {
  site: {
    availability: "Offen für internationale Remote-Möglichkeiten",
    location: "Jaipur, Indien",
    countries: {
      US: "USA",
      CA: "Kanada",
      UK: "Vereinigtes Königreich",
      DE: "Deutschland",
      CH: "Schweiz",
      SE: "Schweden",
      CN: "China",
      AU: "Australien",
      SG: "Singapur",
      NZ: "Neuseeland",
      IN: "Indien",
    },
    regions: {
      "United States": "USA",
      Canada: "Kanada",
      "United Kingdom": "Vereinigtes Königreich",
      Europe: "Europa",
      China: "China",
      "Asia-Pacific": "Asien-Pazifik",
      India: "Indien",
    },
  },

  nav: {
    "/": {
      label: "Start",
      summary: "Forward Deployed Engineer · Cloud & GenAI",
    },
    "/about": { label: "Über mich", summary: "Der Engineer hinter der Arbeit" },
    "/expertise": {
      label: "Expertise",
      summary: "Kompetenzen im gesamten Stack",
    },
    "/experience": {
      label: "Erfahrung",
      summary: "{years} Jahre Engineering-Rollen",
    },
    "/projects": {
      label: "Projekte",
      summary: "Fallstudien & Kundenprojekte im Live-Betrieb",
    },
    "/snugbox": {
      label: "Snugbox",
      summary: "Meine Android-App zum Speichern von Links",
    },
    "/split-money": {
      label: "Split Money",
      summary: "Meine Android-App zum Teilen von Reisekosten",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "Lebenslauf-Editor & Vorlagen",
    },
    "/certifications": {
      label: "Zertifikate",
      summary: "Nachprüfbare Zertifizierungen",
    },
    "/training": { label: "Schulungen", summary: "Kurse, die ich unterrichte" },
    "/contact": { label: "Kontakt", summary: "Gespräch beginnen" },
    "/accessibility": {
      label: "Barrierefreiheit",
      summary: "Leseeinstellungen und Erklärung",
    },
    "/account": {
      label: "Konto",
      summary: "Ihr Profil und gespeicherte Lebensläufe",
    },
  },

  chrome: {
    skipToContent: "Zum Hauptinhalt springen",
    homeLabel: "Rudresh Oza – Startseite",
    letsTalk: "Kontakt aufnehmen",
    search: "Suchen",
    searchSite: "Website durchsuchen",
    downloadResume: "Lebenslauf laden",
    downloadResumePdf: "Lebenslauf herunterladen (PDF)",
    emailRudresh: "E-Mail an Rudresh",
    backToTop: "Nach oben",
    hire: "Engagieren:",
    hireByRole: "Nach Rolle engagieren",
    otherRoles: "Weitere Rollen",
    also: "Außerdem:",
    madeWith: "Gemacht mit",
    love: "Liebe",
    inIndia: "in Indien",
    footerTagline:
      "Durchdachte Software, intelligente Systeme und skalierbare digitale Produkte.",
    mainNavigation: "Hauptnavigation",
    mobileNavigation: "Mobile Navigation",
    menu: "Menü",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    previewTitle: "Vorschau: {page}",
    youAreHere: "Sie sind hier",
    switchToLight: "Zum hellen Modus wechseln",
    switchToDark: "Zum dunklen Modus wechseln",
    language: "Sprache",
    languageMenu: "Sprache auswählen",
    currentLanguage: "Aktuelle Sprache: {language}",
    englishOnlyNotice:
      "Die ausführlichen Inhalte dieser Seite sind nur auf Englisch verfügbar.",
    opensInNewTab: "(öffnet in neuem Tab)",
    translationNote:
      "Mit KI-Unterstützung übersetzt. Die englische Version ist das Original.",
    googleTranslate: "Weitere Sprachen (Google Übersetzer)",
    googleTranslateNote:
      "Maschinelle Übersetzung durch Google. Sie kann ungenau sein, und die Seite öffnet sich im Übersetzungsdienst von Google.",
  },

  palette: {
    placeholder: "Seiten, Projekte, Kurse, Zertifikate suchen…",
    empty: "Keine Treffer. Versuchen Sie „GenAI“, „Databricks“ oder „Kontakt“.",
    groups: {
      MostLoving: "Beliebtestes Produkt",
      Pages: "Seiten",
      Projects: "Projekte",
      Courses: "Kurse",
      Certifications: "Zertifikate",
      Actions: "Aktionen",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "{role} engagieren",
    toggleTheme: "Darstellung wechseln",
    copyEmail: "E-Mail kopieren",
    copied: "{email} kopiert",
    emailIs: "E-Mail: {email}",
    opensInNewTab: "öffnet in neuem Tab",
    navigate: "wählen",
    open: "öffnen",
    close: "schließen",
    signIn: "Mit Google anmelden",
    signOut: "Abmelden",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "für GenAI-Agenten, Apps und Cloud-Plattformen",
    description:
      "Ich arbeite direkt in Kundenteams, vom ersten Gespräch bis zur Produktion: heute als Freelancer an KI-Lösungen für die Lieferkette, zuvor an Transfer und Split für die Buchungsplattform von Anchor, die von {clients}+ Kunden genutzt wird",
    exploreWork: "Meine Arbeit ansehen",
    highlights: "Berufliche Highlights",
    portraitAlt: "Rudresh Oza",
    facts: [
      {
        label: "Jahre professionelles Engineering",
        context: "Seit 2020",
      },
      {
        label: "Kunden, die Transfer & Split nutzen",
        context: "Full Stack · Anchor",
      },
      {
        label: "Einlösungstransaktionen in sechs Monaten",
        context: "Produktwirkung",
      },
      {
        label: "Schnellere Transfer- & Split-Transaktionen",
        context: "Performance",
      },
      {
        label: "Geschulte Teilnehmende in Full Stack & GenAI",
        context: "Schulung · 5 Jahre",
      },
    ],
  },

  work: {
    selectedHeading: "Ausgewählte Projekte",
    selectedDescription:
      "Drei von {count} Projekten, jeweils mit Architektur und dem Request-Fluss, den sie ausführt",
    viewAll: "Alle Projekte ansehen ({count})",
    galleryHeading: "Projekte & Fallstudien",
    galleryDescription: "{count} Projekte, unter anderem für {clients}",
    caseStudies: "Fallstudien",
    liveProducts: "Produkte im Live-Betrieb",
    categoriesLabel: "Projektkategorien",
    categories: {
      All: "Alle",
      "Full Stack": "Full Stack",
      Mobile: "Mobile",
      Web: "Web",
      Cloud: "Cloud",
      GenAI: "GenAI",
      "Data Engineering": "Data Engineering",
    },
    categoryCard: {
      GenAI: "Generative KI",
      Cloud: "Cloud & Engineering",
    },
    projectOne: "{count} Projekt",
    projectMany: "{count} Projekte",
    inCategory: "in {category}",
    moreTech: "weitere Technologien",
    client: "Kunde",
    requestFlow: "{title}: Request-Fluss",
    exploreCaseStudy: "Fallstudie ansehen",
    exploreCaseStudyAria: "Fallstudie ansehen: {title}",
    caseStudy: "Fallstudie",
    live: "Live",
    liveAria: "{label} für {title} (öffnet in neuem Tab)",
    companyWebsites: "Unternehmenswebsites",
    empty: "In dieser Kategorie gibt es noch keine Projekte.",
    showAll: "Alle Projekte anzeigen",
    illustrative: "Beispielhafte Architektur",
    layersHeading: "Die Ebenen, auf denen ich arbeite",
    layersHint: "Ebene auswählen, um zu sehen, was ich dort tue",
    layersLabel: "Engineering-Ebenen",
    layersLine1: "Ein System.",
    layersLine2: "Viele Möglichkeiten.",
    layersCaption: "Full Stack · Cloud · KI · Daten",
  },

  globe: {
    heading: "Kunden in elf Ländern",
    description:
      "Darunter neun Städte in Indien. Wählen Sie einen Ort, um den Globus dorthin zu drehen.",
    earthAlt: "Erde mit den Kontinenten",
    countriesLabel: "Länder der Kunden",
    canvasLabel:
      "Erde mit Markierungen für Kundenländer; ausgewählt: {country}",
    pause: "Globus-Drehung anhalten",
    resume: "Globus-Drehung fortsetzen",
    credit: "Erdbilder: NASA Earth Observatory",
  },

  collab: {
    description:
      "Ich arbeite von {location} aus, Zeitzone {timezone}, mit Kunden in elf Ländern. Schicken Sie mir eine Stelle, ein Projektbriefing oder eine Frage.",
    contact: "Kontakt aufnehmen",
    downloadResume: "Lebenslauf herunterladen",
    linkedin: "Auf LinkedIn vernetzen",
  },

  about: {
    howIWork: "Wie ich arbeite",
    hireAs:
      "Engagieren Sie mich als {fde}, {genai} oder {fullstack} für Teams in den USA, im Vereinigten Königreich, in Europa und in China.",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "GenAI-Entwickler",
      fullstack: "Full-Stack-Entwickler",
    },
    paragraph1:
      "Ich bin Rudresh, Softwareentwickler mit {years} Jahren Erfahrung in der Entwicklung von Webanwendungen, Unternehmenssoftware, Cloud-Plattformen und KI-gestützten Lösungen.",
    paragraph2:
      "Meine Arbeit deckt den gesamten Engineering-Lebenszyklus ab: vom Entwurf von Oberflächen und Backend-Diensten über die Entwicklung von KI-Workflows bis zur Verbesserung der Zuverlässigkeit im Produktivbetrieb.",
    paragraph3:
      "Ich löse gern komplexe Probleme, entwerfe wartbare Architekturen und arbeite mit verteilten Teams zusammen, um Produkte zu liefern, die echten Geschäftswert schaffen.",
    moreAboutMe: "Mehr über mich",
    principles: [
      {
        title: "Skalierbar von Anfang an",
        text: "Wartbare Systeme bauen, die mit den Geschäftsanforderungen mitwachsen.",
      },
      {
        title: "KI mit Zweck",
        text: "Sprachmodelle und agentische Workflows einsetzen, um praktische Probleme zu lösen.",
      },
      {
        title: "Zuverlässig in Produktion",
        text: "Observability, Performance und Betriebssicherheit haben Vorrang.",
      },
      {
        title: "Verantwortung über den Code hinaus",
        text: "Beitrag zu Architektur, Umsetzung, Deployment und kontinuierlicher Verbesserung.",
      },
    ],
    eyebrow: "Der Mensch hinter dem Code",
    title: "Engineering mit Produktdenken.",
    description:
      "Durchdachte Architektur, praxisnahe KI und Verantwortung von der ersten Idee bis zur Produktion.",
    figure: "Abb. 01 — Porträt",
    illustrated: "Illustriert",
    portraitAlt: "Illustriertes Porträt von Rudresh Oza",
    hubYears: "{years} Jahre",
    hubCaption: "Cloud & GenAI",
    philosophyEyebrow: "Engineering-Philosophie",
    philosophyHeading: "Einfachheit. Skalierung. Wirkung.",
    philosophy: [
      {
        title: "Architektur vor Komplexität",
        text: "Die passende Abstraktionsebene wählen und auf Wartbarkeit auslegen.",
      },
      {
        title: "Performance als Feature",
        text: "Reaktionsschnelle Anwendungen mit effizienten APIs, Datenzugriffen und Rendering bauen.",
      },
      {
        title: "Intelligente Systeme, praktische Ergebnisse",
        text: "KI dort integrieren, wo sie ein echtes Geschäftsproblem löst.",
      },
      {
        title: "Verantwortung von Anfang bis Produktion",
        text: "Wert auf Qualität, Tests, Observability, Deployment und Iteration legen.",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "Karriere",
      title: "Erfahrung im Bauen und Weiterentwickeln von Software.",
      description:
        "{years} Jahre Engineering-Verantwortung und {students}+ geschulte Teilnehmende, von kundennahen Weberlebnissen bis zu Cloud-Plattformen und intelligenten Agenten. {definition}",
    },
    certifications: {
      eyebrow: "Qualifikationen",
      title: "Zertifiziert in Cloud, Daten und KI.",
      description:
        "Branchenzertifikate, die die praktische Engineering-Arbeit untermauern, jeweils beim Aussteller überprüfbar.",
    },
    training: {
      eyebrow: "Schulung & Mentoring",
      title: "Lehren, was ich in Produktion baue.",
      description:
        "{students}+ Studierende und Fachkräfte in {trainingYears} Jahren geschult in Full-Stack-Webentwicklung und generativer KI, mit eigenen Schwerpunkten zu Backend und Datenbankdesign, Cloud-Infrastruktur, Databricks und Forward Deployed Engineering.",
    },
    accessibility: {
      eyebrow: "Barrierefreiheit",
      title: "Diese Website so lesen, wie es für Sie passt.",
      description:
        "Passen Sie Textgröße, Kontrast, Bewegung und Schrift an. Änderungen gelten sofort auf jeder Seite und bleiben auf diesem Gerät gespeichert.",
    },
  },

  a11y: {
    displayHeading: "Anzeigeeinstellungen",
    savedNote:
      "Nur in diesem Browser gespeichert; es wird nichts irgendwohin gesendet.",
    textSize: "Textgröße",
    sizes: { default: "Standard", large: "Groß", larger: "Größer" },
    settings: {
      reduceMotion: {
        label: "Bewegung reduzieren",
        description:
          "Stoppt den rotierenden Globus, die beim Scrollen gezeichneten Linien, das fahrende Auto, Hover-Effekte und den Themenwechsel-Effekt.",
      },
      highContrast: {
        label: "Hoher Kontrast",
        description:
          "Dunklerer Text, kräftigere Rahmen und deckende Flächen im hellen wie im dunklen Modus.",
      },
      readableFont: {
        label: "Gut lesbare Schrift",
        description:
          "Wechselt zu Atkinson Hyperlegible, die für Menschen mit eingeschränktem Sehvermögen entwickelt wurde, mit großzügigerem Abstand.",
      },
      underlineLinks: {
        label: "Links unterstreichen",
        description:
          "Unterstreicht Links im Fließtext, damit sie nicht allein auf Farbe angewiesen sind.",
      },
    },
    deviceMotion:
      "Ihr Gerät verlangt bereits reduzierte Bewegung, daher bleibt sie aktiv.",
    reset: "Auf Standard zurücksetzen",
    savedStatus: "Auf diesem Gerät gespeichert.",
    resetStatus: "Einstellungen auf Standard zurückgesetzt.",
    statementEyebrow: "Erklärung zur Barrierefreiheit",
    statementHeading: "Was die Website bereits leistet.",
    features: [
      {
        title: "Tastaturbedienung",
        detail:
          "Links, Schaltflächen und Bedienelemente sind mit der Tabulatortaste erreichbar und zeigen einen sichtbaren Fokusrahmen.",
      },
      {
        title: "Befehlspalette",
        detail:
          "Mit ⌘K oder Strg+K suchen Sie und springen zu jeder Seite, jedem Projekt, Kurs oder Zertifikat.",
      },
      {
        title: "Ihre Bewegungseinstellung",
        detail:
          "Verlangt Ihr Gerät reduzierte Bewegung, stoppen die Animationen, ohne dass Sie hier etwas ändern müssen.",
      },
      {
        title: "Dezente Dekoration",
        detail:
          "Dekorative Linien, Diagramme und Symbole sind für Screenreader ausgeblendet, und Schaltflächen ohne Text haben Beschriftungen.",
      },
      {
        title: "Heller und dunkler Modus",
        detail:
          "Wechseln Sie die Darstellung in der Kopfzeile oder über die Befehlspalette; Ihre Wahl wird auf diesem Gerät gespeichert.",
      },
      {
        title: "Sprunglink",
        detail:
          "Der erste Halt beim Drücken der Tabulatortaste ist ein Link, der an der Kopfzeile vorbei zum Hauptinhalt springt.",
      },
      {
        title: "Sprachen",
        detail:
          "Die Website ist in {count} Sprachen verfügbar und lässt sich in der Kopfzeile oder in der Fußzeile umschalten. Jede Seite gibt ihre Sprache an, damit Screenreader sie korrekt aussprechen, und rein englische Inhalte auf einer übersetzten Seite sind als Englisch gekennzeichnet.",
      },
    ],
    feedback:
      "Ist Ihnen etwas schwer nutzbar aufgefallen? {link}, und ich gehe der Sache nach.",
    feedbackLink: "Schreiben Sie an {email}",
    feedbackSubject: "Feedback zur Barrierefreiheit",
  },

  experienceExtras: {
    education: "Ausbildung",
    degree: "Bachelor of Technology · Informatik",
    trainingEyebrow: "Schulung & Mentoring",
    studentsTrained: "Geschulte Teilnehmende",
    viewTraining: "Schulungen & Kurse ansehen",
  },

  contact: {
    eyebrow: "Kontakt aufnehmen",
    title: "Lassen Sie uns etwas Sinnvolles bauen.",
    description:
      "Haben Sie eine Aufgabe rund um Full-Stack-Engineering, Cloud-Plattformen, generative KI oder Datensysteme? Ich freue mich über den Austausch.",
    heading: "Ein Gespräch ist ein guter Anfang.",
    intro:
      "Mich interessieren internationale Remote-Teams, denen Engineering-Qualität, Eigenverantwortung, Zusammenarbeit und kontinuierliches Lernen wichtig sind.",
    downloadResume: "Lebenslauf herunterladen",
    nameLabel: "Name",
    namePlaceholder: "Ihr Name",
    emailLabel: "Geschäftliche E-Mail",
    emailPlaceholder: "sie@firma.de",
    subjectLabel: "Betreff",
    subjectPlaceholder: "Eine Gelegenheit, gemeinsam etwas zu bauen",
    messageLabel: "Nachricht",
    messagePlaceholder: "Erzählen Sie mir von Ihrem Team oder Projekt…",
    errorName: "Bitte geben Sie Ihren Namen ein.",
    errorEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    errorSubject: "Bitte geben Sie einen Betreff ein.",
    errorMessage: "Bitte geben Sie Ihre Nachricht ein.",
    signIn: "Mit Google anmelden",
    signInPrompt: "um Name und E-Mail auszufüllen.",
    draftNote:
      "Öffnet einen Entwurf in Ihrer E-Mail-App. Die Nachricht wird erst gesendet, wenn Sie die E-Mail abschicken.",
    submit: "E-Mail-Entwurf öffnen",
    submitting: "Entwurf wird geöffnet…",
    draftReady:
      "Ihr E-Mail-Entwurf ist bereit. Senden Sie ihn aus Ihrer E-Mail-App ab, um Ihre Nachricht zu übermitteln.",
    draftFailed:
      "Ihre E-Mail-App konnte nicht geöffnet werden. Bitte schreiben Sie direkt an {email}.",
  },

  faq: {
    eyebrow: "Fragen",
    title: "Häufig gestellte Fragen",
    fdeDefinition:
      "Ein Forward Deployed Engineer (FDE) ist ein Softwareentwickler, der direkt im Team eines Kunden arbeitet, um ein Produkt oder eine KI-Plattform in eine funktionierende Lösung für diesen Kunden zu verwandeln.",
    certificationItem: "{name} ({issuer})",
    courseHours: "{title} ({hours} Stunden)",
    about: [
      {
        question: "Was ist ein Forward Deployed Engineer?",
        answer:
          "{definition} Ein FDE grenzt das Problem gemeinsam mit den Nutzenden ab, baut und integriert die Software und begleitet den Produktivstart, mit einer Kombination aus Full-Stack-, Cloud- und Kundenkompetenz.",
      },
      {
        question: "Was macht Rudresh Oza?",
        answer:
          "{name} arbeitet als {role} in {location}. Entwickelt werden Agenten für generative KI mit LangChain und LangGraph, Full-Stack-Webanwendungen mit React, Node.js und FastAPI sowie Cloud-Plattformen auf AWS und Azure, unter anderem für {clients}.",
      },
      {
        question: "Wie viel Erfahrung hat Rudresh Oza?",
        answer:
          "{name} hat {years} Jahre professionelle Softwareentwicklung seit {year} bei HornBlower Encore Studio, RevDau Industries, Celebal Technologies und als Freelancer. Daneben wurden in {trainingYears} Jahren {students}+ Studierende und Fachkräfte geschult.",
      },
      {
        question: "Welche Zertifikate besitzt Rudresh Oza?",
        answer: "{name} besitzt {count} nachprüfbare Zertifikate: {list}.",
      },
    ],
    contact: [
      {
        question: "Ist Rudresh Oza für Remote-Arbeit verfügbar?",
        answer:
          "Ja. {name} ist offen für internationale Remote-Möglichkeiten und arbeitet von {location} aus in der Zeitzone {timezone}. Projekte wurden für Kunden in elf Ländern geliefert; ebenso ist ein Einsatz vor Ort in Jaipur möglich.",
      },
      {
        question: "Worüber kann ich Rudresh Oza kontaktieren?",
        answer:
          "Über Forward-Deployed-Engineer-Rollen in internationalen Teams, GenAI-Agenten- und RAG-Projekte, Full-Stack-Web- und Mobile-Apps, Cloud-Plattformen auf AWS und Azure, Data Engineering mit Databricks sowie Schulungen für Unternehmen oder Hochschulen.",
      },
      {
        question: "Wie kontaktiere ich Rudresh Oza?",
        answer:
          "Schreiben Sie an {email}, nutzen Sie das Kontaktformular auf dieser Seite (es öffnet einen Entwurf in Ihrer E-Mail-App) oder schreiben Sie auf LinkedIn. Angaben zu Rolle oder Projekt, Zeitplan und Teamgröße helfen, konkret zu antworten.",
      },
    ],
    training: [
      {
        question: "Welche Schulungsformate bietet Rudresh Oza an?",
        answer:
          "Rudresh bietet {count} Formate an: {list}. Die Kurse finden online oder vor Ort statt und basieren jeweils auf echter Kundenarbeit statt auf Demos.",
      },
      {
        question: "Wie lang sind die Kurse?",
        answer:
          "Die {count} Kernkurse dauern zwischen {min} und {max} Stunden: {list}.",
      },
      {
        question:
          "Wie buche ich eine Schulung für ein Team oder eine Hochschule?",
        answer:
          "Senden Sie eine Schulungsanfrage per E-Mail oder nutzen Sie die Kontaktseite mit Angaben zu Zielgruppe, Zielen und bevorzugtem Format. Rudresh schlägt die passende Kursstruktur und die passenden Module für Ihre Gruppe vor.",
      },
    ],
  },

  roles: {
    contact: "Kontakt aufnehmen",
    seeCaseStudies: "Fallstudien ansehen",
    proofEyebrow: "Belege",
    workHeading: "Arbeiten, die es zeigen",
    stackEyebrow: "Stack",
    stackHeading: "Womit ich baue",
    whereEyebrow: "Wo",
    whereHeading:
      "Zusammenarbeit mit Teams in den USA, im Vereinigten Königreich, in Europa und in China",
    whereDescription:
      "Kundenprojekte wurden in diesen Regionen umgesetzt; ich arbeite remote von Jaipur, Indien, in der Zeitzone IST (UTC+5:30).",
    credentialsEyebrow: "Qualifikationen",
    credentialsHeading: "Nachprüfbare Zertifikate",
    verify: "Zertifikat prüfen",
    alsoTeach: "Das unterrichte ich auch: siehe den Kurs {course}.",
    faqEyebrow: "Fragen zur Einstellung",
    faqTitle: "{role} engagieren",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Forward Deployed Engineer engagieren",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza arbeitet von {location} aus auf diese Weise: im Team des Kunden, vom ersten Gespräch bis zur Produktion, und baut GenAI-Agenten, Full-Stack-Produkte und Cloud-Plattformen. Kundenprojekte umfassten die USA, das Vereinigte Königreich, Europa und China.",
      leadQuestion: "Was ist ein Forward Deployed Engineer?",
      leadAnswer:
        "{definition} Rudresh Oza grenzt das Problem gemeinsam mit den Nutzenden ab, baut und integriert die Software und begleitet den Produktivstart.",
    },
    genai: {
      label: "GenAI-Entwickler",
      eyebrow: "GenAI-Entwickler engagieren",
      title: "GenAI-Entwickler",
      occupation: "Entwickler für generative KI",
      intro:
        "Rudresh Oza entwickelt Agenten für generative KI mit LangChain und LangGraph: werkzeugverbundene Agenten mit Gedächtnis, persistiertem Zustand, strukturierten Ausgaben und nachvollziehbarer Ausführung (Tracing). Die Arbeit erfolgt von {location} aus mit Teams in den USA, im Vereinigten Königreich, in Europa und in China.",
      leadQuestion: "Was entwickelt Rudresh Oza als GenAI-Entwickler?",
      leadAnswer:
        "Werkzeugverbundene Agenten mit LangChain und LangGraph, mit Gedächtnis, persistiertem Zustand, strukturierten Ausgaben und nachvollziehbarer Ausführung. Beispiele: {examples}.",
    },
    fullstack: {
      label: "Full-Stack-Entwickler",
      eyebrow: "Full-Stack-Entwickler engagieren",
      title: "Full-Stack-Entwickler",
      occupation: "Full-Stack-Entwickler",
      intro:
        "Rudresh Oza ist Full-Stack-Entwickler mit {years} Jahren Erfahrung: Oberflächen mit React und Next.js, Dienste mit Node.js und FastAPI sowie Cloud-Plattformen auf Azure und AWS. Dazu gehören Transfer und Split für {clients}+ Kunden, analytische Dashboards und KI-Funktionen. Die Arbeit erfolgt remote von {location} aus mit Teams in den USA, im Vereinigten Königreich, in Europa und in China.",
      leadQuestion: "Was entwickelt Rudresh Oza als Full-Stack-Entwickler?",
      leadAnswer:
        "Oberflächen mit React und Next.js, Dienste mit Node.js und FastAPI sowie Cloud-Plattformen auf Azure und AWS. Beispiele: {examples}.",
    },
    regionQuestion:
      "Arbeitet Rudresh Oza mit Teams in den USA, im Vereinigten Königreich, in Europa und in China?",
    regionAnswer:
      "Ja. Kundenprojekte gab es in {countries}. Verfügbarkeit: {availability}. Standort ist {location}, Zeitzone {timezone}.",
    projectsQuestion: "Welche Projekte zeigen die Arbeit als {occupation}?",
    projectsAnswer:
      "{examples}. Zu jedem gibt es eine Fallstudie mit der Architektur und den eigenen Beiträgen.",
    hireQuestion: "Wie kann ich Rudresh Oza als {occupation} engagieren?",
    hireAnswer:
      "Schreiben Sie an {email}, nutzen Sie die Kontaktseite oder schreiben Sie auf LinkedIn. Angaben zu Rolle oder Projekt, Zeitplan und Teamgröße helfen, konkret zu antworten.",
  },

  testimonials: {
    heading: "Referenzen",
    carousel: "Referenzen",
    slide: "Referenz {n} von {total}",
    show: "Referenz {n} von {total} anzeigen",
    previous: "Vorherige Referenz",
    next: "Nächste Referenz",
    showing: "Referenz {n} von {total} wird angezeigt",
    quotesNotice:
      "Die Zitate stehen im englischen Originalwortlaut, in dem sie verfasst wurden.",
  },

  share: {
    site: "Diese Website teilen",
    app: "{app} teilen",
    shareOn: "Teilen über",
    copied: "Link kopiert. Fügen Sie ihn in einen {target}-Chat ein.",
    copyManually: "Diesen Link kopieren: {url}",
  },

  errors: {
    notFoundTitle: "Seite nicht gefunden",
    notFoundBody: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    goHome: "Zur Startseite",
    errorTitle: "Diese Seite konnte nicht geladen werden",
    errorBody:
      "Auf unserer Seite ist etwas schiefgelaufen. Laden Sie die Seite neu oder kehren Sie zur Startseite zurück.",
    tryAgain: "Erneut versuchen",
  },

  seo: {
    siteDescription:
      "Rudresh Oza ist Forward Deployed Engineer (FDE) in Jaipur, Indien: Full-Stack-Apps, Cloud-Plattformen auf Azure und AWS sowie Agentensysteme für generative KI.",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE), Cloud & GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer & GenAI-Entwickler",
        description:
          "Rudresh Oza engagieren: Forward Deployed Engineer in Jaipur, Indien, für GenAI-Agenten, Full-Stack-Apps und AWS- und Azure-Cloud-Plattformen für Remote-Teams.",
      },
      "/about": {
        title: "Über Rudresh Oza — Full-Stack-, Cloud- & GenAI-Engineer",
        description:
          "Lernen Sie Rudresh Oza kennen, Forward Deployed Engineer in Jaipur, Indien, mit {years} Jahren Erfahrung in Web-Apps, Cloud-Plattformen und KI-Produkten.",
      },
      "/projects": {
        title: "Projekte & Fallstudien — GenAI, Cloud, Web | Rudresh Oza",
        description:
          "Fallstudien von Rudresh Oza: KI-Agenten für Musik, ein Digital Twin der Lieferkette, Buchungsplattformen, Mobile-Apps mit On-Device-ML und Next.js-Websites.",
      },
      "/training": {
        title: "GenAI-, Full-Stack- & Databricks-Schulung | Rudresh Oza",
        description:
          "Firmenschulungen und Online-Kurse von Rudresh Oza aus Jaipur, Indien: GenAI, Full Stack, Backend, Cloud, Databricks und Forward Deployed Engineering.",
      },
      "/contact": {
        title: "Rudresh Oza kontaktieren & engagieren — Remote, Indien",
        description:
          "Kontaktieren Sie Rudresh Oza: Remote-Entwickler für GenAI, Full Stack oder Cloud engagieren, Firmenschulungen buchen oder FDE-Rollen besprechen.",
      },
      "/forward-deployed-engineer": {
        title: "Forward Deployed Engineer (FDE) engagieren | Rudresh Oza",
        description:
          "Rudresh Oza engagieren: Forward Deployed Engineer in Jaipur, Indien, für GenAI-Agenten und Cloud-Plattformen für Teams in USA, UK, Europa und China.",
      },
      "/genai-developer": {
        title: "GenAI-Entwickler engagieren: LangGraph | Rudresh Oza",
        description:
          "Rudresh Oza engagieren: GenAI-Entwickler für LangChain- und LangGraph-Agenten mit RAG und Tracing, für Teams in den USA, UK, Europa und China.",
      },
      "/full-stack-developer": {
        title: "Full-Stack-Entwickler engagieren: React & Node | Rudresh Oza",
        description:
          "Rudresh Oza engagieren: Full-Stack-Entwickler für React, Next.js, Node.js, FastAPI, AWS und Azure, remote für Teams in den USA, UK, Europa und China.",
      },
    },
  },
};
