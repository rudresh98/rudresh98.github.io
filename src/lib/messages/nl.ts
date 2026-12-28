import type { Messages } from "./en";

export const nl: Messages = {
  site: {
    availability: "Beschikbaar voor internationale remote opdrachten",
    location: "Jaipur, India",
    countries: {
      US: "Verenigde Staten",
      CA: "Canada",
      UK: "Verenigd Koninkrijk",
      DE: "Duitsland",
      CH: "Zwitserland",
      SE: "Zweden",
      CN: "China",
      AU: "Australië",
      SG: "Singapore",
      NZ: "Nieuw-Zeeland",
      IN: "India",
    },
    regions: {
      "United States": "Verenigde Staten",
      Canada: "Canada",
      "United Kingdom": "Verenigd Koninkrijk",
      Europe: "Europa",
      China: "China",
      "Asia-Pacific": "Azië-Pacific",
      India: "India",
    },
  },

  nav: {
    "/": {
      label: "Home",
      summary: "Forward Deployed Engineer · Cloud & GenAI",
    },
    "/about": { label: "Over mij", summary: "De engineer achter het werk" },
    "/expertise": {
      label: "Expertise",
      summary: "Vaardigheden door de hele stack",
    },
    "/experience": {
      label: "Ervaring",
      summary: "{years} jaar in engineeringrollen",
    },
    "/projects": {
      label: "Projecten",
      summary: "Casestudy’s en live klantwerk",
    },
    "/snugbox": {
      label: "Snugbox",
      summary: "Mijn Android-app voor het bewaren van links",
    },
    "/split-money": {
      label: "Split Money",
      summary: "Mijn Android-app voor het verdelen van reiskosten",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "Cv-bouwer & sjablonen",
    },
    "/certifications": {
      label: "Certificeringen",
      summary: "Gecontroleerde certificaten",
    },
    "/training": { label: "Training", summary: "Cursussen die ik geef" },
    "/contact": { label: "Contact", summary: "Neem contact op" },
    "/accessibility": {
      label: "Toegankelijkheid",
      summary: "Leesvoorkeuren en verklaring",
    },
    "/account": {
      label: "Account",
      summary: "Uw profiel en opgeslagen cv’s",
    },
  },

  chrome: {
    skipToContent: "Naar hoofdinhoud",
    homeLabel: "Rudresh Oza, startpagina",
    letsTalk: "Neem contact op",
    search: "Zoeken",
    searchSite: "Zoeken op de site",
    downloadResume: "Cv downloaden",
    downloadResumePdf: "Cv downloaden (PDF)",
    emailRudresh: "E-mail Rudresh",
    backToTop: "Naar boven",
    hire: "Inhuren:",
    hireByRole: "Inhuren per rol",
    otherRoles: "Andere rollen",
    also: "Ook:",
    madeWith: "Gemaakt met",
    love: "liefde",
    inIndia: "in India",
    footerTagline:
      "Doordachte software, intelligente systemen en schaalbare digitale producten.",
    mainNavigation: "Hoofdnavigatie",
    mobileNavigation: "Mobiele navigatie",
    menu: "Menu",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    previewTitle: "Voorbeeld van {page}",
    youAreHere: "U bent hier",
    switchToLight: "Overschakelen naar lichte modus",
    switchToDark: "Overschakelen naar donkere modus",
    language: "Taal",
    languageMenu: "Kies een taal",
    currentLanguage: "Huidige taal: {language}",
    englishOnlyNotice:
      "De uitgebreide inhoud op deze pagina is alleen in het Engels beschikbaar.",
    opensInNewTab: "(opent in een nieuw tabblad)",
    translationNote:
      "Vertaald met behulp van AI. De Engelse versie is het origineel.",
    googleTranslate: "Meer talen (Google Translate)",
    googleTranslateNote:
      "Automatische vertaling door Google. Deze kan onnauwkeurig zijn en de pagina opent in de vertaaldienst van Google.",
  },

  palette: {
    placeholder: "Zoek pagina’s, projecten, cursussen, certificeringen…",
    empty: "Geen resultaten. Probeer “GenAI”, “Databricks” of “contact”.",
    groups: {
      MostLoving: "Meest geliefde product",
      Pages: "Pagina’s",
      Projects: "Projecten",
      Courses: "Cursussen",
      Certifications: "Certificeringen",
      Actions: "Acties",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "{role} inhuren",
    toggleTheme: "Thema wisselen",
    copyEmail: "E-mailadres kopiëren",
    copied: "{email} gekopieerd",
    emailIs: "E-mail: {email}",
    opensInNewTab: "opent in een nieuw tabblad",
    navigate: "navigeren",
    open: "openen",
    close: "sluiten",
    signIn: "Inloggen met Google",
    signOut: "Uitloggen",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "die GenAI-agents, apps en cloudplatforms bouwt",
    description:
      "Ik werk binnen klantteams, van het eerste gesprek tot productie: nu als freelancer aan AI-oplossingen voor de supply chain, en eerder aan transfer en split voor het boekingsplatform van Anchor, dat door {clients}+ klanten wordt gebruikt",
    exploreWork: "Bekijk mijn werk",
    highlights: "Professionele hoogtepunten",
    portraitAlt: "Rudresh Oza",
    facts: [
      { label: "Jaar professionele engineering", context: "Sinds 2020" },
      {
        label: "Klanten bediend via transfer en split",
        context: "Full stack · Anchor",
      },
      {
        label: "Verwerkte inwisseltransacties in zes maanden",
        context: "Impact op het product",
      },
      {
        label: "Snellere transfer- en splittransacties",
        context: "Performance",
      },
      {
        label: "Studenten getraind in full-stack en GenAI",
        context: "Training · 5 jaar",
      },
    ],
  },

  work: {
    selectedHeading: "Geselecteerd werk",
    selectedDescription:
      "Drie van de {count} projecten, elk met de architectuur en de request flow die het uitvoert",
    viewAll: "Alle projecten bekijken ({count})",
    galleryHeading: "Projecten en casestudy’s",
    galleryDescription: "{count} projecten, onder meer voor {clients}",
    caseStudies: "Casestudy’s",
    liveProducts: "Live producten",
    categoriesLabel: "Projectcategorieën",
    categories: {
      All: "Alles",
      "Full Stack": "Full Stack",
      Mobile: "Mobiel",
      Web: "Web",
      Cloud: "Cloud",
      GenAI: "GenAI",
      "Data Engineering": "Data-engineering",
    },
    categoryCard: {
      GenAI: "Generatieve AI",
      Cloud: "Cloud en engineering",
    },
    projectOne: "{count} project",
    projectMany: "{count} projecten",
    inCategory: "in {category}",
    moreTech: "meer technologieën",
    client: "Klant",
    requestFlow: "{title}: request flow",
    exploreCaseStudy: "Bekijk de casestudy",
    exploreCaseStudyAria: "Bekijk de casestudy: {title}",
    caseStudy: "Casestudy",
    live: "Live",
    liveAria: "{label} voor {title} (opent in een nieuw tabblad)",
    companyWebsites: "Bedrijfswebsites",
    empty: "Nog geen projecten in deze categorie.",
    showAll: "Alle projecten tonen",
    illustrative: "Illustratieve architectuur",
    layersHeading: "De lagen waarin ik werk",
    layersHint: "Selecteer een laag om te zien wat ik daar doe",
    layersLabel: "Engineeringlagen",
    layersLine1: "Eén systeem.",
    layersLine2: "Veel mogelijkheden.",
    layersCaption: "Full stack · Cloud · AI · Data",
  },

  globe: {
    heading: "Klanten in elf landen",
    description:
      "Waaronder negen steden in India. Selecteer een plek om de globe ernaartoe te draaien.",
    countriesLabel: "Landen van klanten",
    canvasLabel:
      "Aarde met markeringen voor klantlanden; {country} geselecteerd",
    pause: "Rotatie van de globe pauzeren",
    resume: "Rotatie van de globe hervatten",
    earthAlt: "Aarde met de continenten",
    credit: "Aardbeeld: NASA Earth Observatory",
  },

  collab: {
    description:
      "Gevestigd in {location}, in tijdzone {timezone}, met klanten in elf landen. Stuur een functie, een projectbrief of een vraag.",
    contact: "Neem contact op",
    downloadResume: "Cv downloaden",
    linkedin: "Verbinden via LinkedIn",
  },

  about: {
    howIWork: "Hoe ik werk",
    hireAs:
      "Huur mij in als {fde}, {genai} of {fullstack} voor teams in de VS, het VK, Europa en China.",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "GenAI-developer",
      fullstack: "full-stack developer",
    },
    paragraph1:
      "Ik ben Rudresh, software-engineer met {years} jaar ervaring in het bouwen van webapplicaties, bedrijfssoftware, cloudplatforms en AI-oplossingen.",
    paragraph2:
      "Mijn werk beslaat de volledige engineeringcyclus: van het ontwerpen van interfaces en backendservices tot het ontwikkelen van AI-workflows en het verbeteren van de betrouwbaarheid in productie.",
    paragraph3:
      "Ik los graag complexe problemen op, maak onderhoudbare architecturen en werk samen met verspreide teams aan producten die echte zakelijke waarde opleveren.",
    moreAboutMe: "Meer over mij",
    principles: [
      {
        title: "Schaalbaar door ontwerp",
        text: "Onderhoudbare systemen bouwen die meegroeien met de eisen van het bedrijf.",
      },
      {
        title: "AI met een doel",
        text: "Taalmodellen en agentische workflows inzetten om praktische problemen op te lossen.",
      },
      {
        title: "Betrouwbaar in productie",
        text: "Prioriteit geven aan observability, performance en operationele betrouwbaarheid.",
      },
      {
        title: "Eigenaarschap voorbij de code",
        text: "Bijdragen aan architectuur, implementatie, deployment en verbetering.",
      },
    ],
    eyebrow: "De mens achter de code",
    title: "Engineering met een productmindset.",
    description:
      "Doordachte architectuur, praktische AI en eigenaarschap van het eerste idee tot productie.",
    figure: "Fig. 01 — Portret",
    illustrated: "Geïllustreerd",
    portraitAlt: "Geïllustreerd portret van Rudresh Oza",
    hubYears: "{years} jaar",
    hubCaption: "Cloud & GenAI",
    philosophyEyebrow: "Engineeringfilosofie",
    philosophyHeading: "Eenvoud. Schaal. Impact.",
    philosophy: [
      {
        title: "Architectuur vóór complexiteit",
        text: "Het juiste abstractieniveau kiezen en ontwerpen voor onderhoudbaarheid.",
      },
      {
        title: "Performance als feature",
        text: "Responsieve applicaties bouwen met efficiënte API’s, gegevenstoegang en rendering.",
      },
      {
        title: "Intelligente systemen, praktische resultaten",
        text: "AI integreren wanneer het een zinvol zakelijk probleem oplost.",
      },
      {
        title: "Eigenaarschap van begin tot productie",
        text: "Zorg voor kwaliteit, testen, observability, deployment en iteratie.",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "Loopbaan",
      title: "Ervaring met het bouwen en doorontwikkelen van software.",
      description:
        "{years} jaar eigenaarschap in engineering en {students}+ getrainde studenten, van klantgerichte webervaringen tot cloudplatforms en intelligente agents. {definition}",
    },
    certifications: {
      eyebrow: "Certificaten",
      title: "Gecertificeerd in cloud, data en AI.",
      description:
        "Branchecertificeringen die praktisch engineeringwerk ondersteunen, stuk voor stuk te controleren bij de uitgever.",
    },
    training: {
      eyebrow: "Training en begeleiding",
      title: "Lesgeven over wat ik in productie bouw.",
      description:
        "{students}+ studenten en professionals getraind in {trainingYears} jaar, in full-stack webontwikkeling en Generative AI, met aparte tracks voor backend en databaseontwerp, cloudinfrastructuur, Databricks en Forward Deployed Engineering.",
    },
    accessibility: {
      eyebrow: "Toegankelijkheid",
      title: "Lees deze site op uw manier.",
      description:
        "Pas tekstgrootte, contrast, beweging en lettertype aan. Wijzigingen gelden direct op elke pagina en blijven op dit apparaat bewaard.",
    },
  },

  a11y: {
    displayHeading: "Weergave-instellingen",
    savedNote: "Alleen in deze browser opgeslagen; er wordt niets verzonden.",
    textSize: "Tekstgrootte",
    sizes: { default: "Standaard", large: "Groot", larger: "Groter" },
    settings: {
      reduceMotion: {
        label: "Beweging beperken",
        description:
          "Stopt de draaiende globe, de met scrollen getekende lijnen, de rijdende auto, hover-effecten en de themawissel-animatie.",
      },
      highContrast: {
        label: "Hoog contrast",
        description:
          "Donkerdere tekst, sterkere randen en effen vlakken in zowel het lichte als het donkere thema.",
      },
      readableFont: {
        label: "Leesbaar lettertype",
        description:
          "Schakelt over op Atkinson Hyperlegible, ontworpen voor slechtzienden, met ruimere tekenspatiëring.",
      },
      underlineLinks: {
        label: "Links onderstrepen",
        description:
          "Onderstreept links in lopende tekst, zodat ze niet alleen op kleur vertrouwen.",
      },
    },
    deviceMotion:
      "Uw apparaat vraagt al om minder beweging, dus deze instelling blijft aan.",
    reset: "Standaardwaarden herstellen",
    savedStatus: "Opgeslagen op dit apparaat.",
    resetStatus: "Instellingen hersteld naar de standaardwaarden.",
    statementEyebrow: "Toegankelijkheidsverklaring",
    statementHeading: "Wat de site al doet.",
    features: [
      {
        title: "Toetsenbordnavigatie",
        detail:
          "Links, knoppen en bedieningselementen zijn bereikbaar met Tab en tonen een zichtbare focusrand.",
      },
      {
        title: "Opdrachtenpalet",
        detail:
          "Druk op ⌘K of Ctrl+K om te zoeken en direct naar een pagina, project, cursus of certificering te gaan.",
      },
      {
        title: "Uw bewegingsinstelling",
        detail:
          "Als uw apparaat om minder beweging vraagt, stoppen animaties zonder dat u hier iets hoeft te wijzigen.",
      },
      {
        title: "Rustige decoratie",
        detail:
          "Decoratieve lijnen, diagrammen en pictogrammen zijn verborgen voor schermlezers en knoppen met alleen een pictogram hebben een label.",
      },
      {
        title: "Lichte en donkere thema’s",
        detail:
          "Wissel van thema via de header of het opdrachtenpalet; uw keuze wordt op dit apparaat onthouden.",
      },
      {
        title: "Skiplink",
        detail:
          "Het eerste wat u met Tab bereikt, is een link die de header overslaat en naar de hoofdinhoud springt.",
      },
      {
        title: "Talen",
        detail:
          "De site is beschikbaar in {count} talen, te wisselen via de header of de footer. Elke pagina geeft haar taal aan, zodat schermlezers die correct uitspreken, en uitsluitend Engelse inhoud op een vertaalde pagina is als Engels gemarkeerd.",
      },
    ],
    feedback:
      "Iets gevonden dat lastig te gebruiken is? {link}, dan ga ik ermee aan de slag.",
    feedbackLink: "Stuur een e-mail naar {email}",
    feedbackSubject: "Feedback over toegankelijkheid",
  },

  experienceExtras: {
    education: "Opleiding",
    degree: "Bachelor of Technology · Computer Science",
    trainingEyebrow: "Training en begeleiding",
    studentsTrained: "Getrainde studenten",
    viewTraining: "Training en cursussen bekijken",
  },

  contact: {
    eyebrow: "Neem contact op",
    title: "Laten we iets betekenisvols bouwen.",
    description:
      "Een opdracht rond full-stack engineering, cloudplatforms, Generative AI of datasystemen? Graag maak ik kennis.",
    heading: "Een gesprek is een goed begin.",
    intro:
      "Ik zoek internationale remote teams die waarde hechten aan engineeringkwaliteit, eigenaarschap, samenwerking en continu leren.",
    downloadResume: "Cv downloaden",
    nameLabel: "Naam",
    namePlaceholder: "Uw naam",
    emailLabel: "Zakelijk e-mailadres",
    emailPlaceholder: "u@bedrijf.nl",
    subjectLabel: "Onderwerp",
    subjectPlaceholder: "Een kans om samen te bouwen",
    messageLabel: "Bericht",
    messagePlaceholder: "Vertel over uw team of project…",
    errorName: "Vul uw naam in.",
    errorEmail: "Vul een geldig e-mailadres in.",
    errorSubject: "Vul een onderwerp in.",
    errorMessage: "Vul uw bericht in.",
    signIn: "Inloggen met Google",
    signInPrompt: "om uw naam en e-mailadres in te vullen.",
    draftNote:
      "Opent een concept in uw e-mailapp. Uw bericht wordt pas verstuurd wanneer u de e-mail verstuurt.",
    submit: "E-mailconcept openen",
    submitting: "Concept openen…",
    draftReady:
      "Uw e-mailconcept staat klaar. Verstuur het vanuit uw e-mailapp om uw bericht te voltooien.",
    draftFailed:
      "Uw e-mailapp kon niet worden geopend. Stuur een e-mail naar {email}.",
  },

  faq: {
    eyebrow: "Vragen",
    title: "Veelgestelde vragen",
    fdeDefinition:
      "Een Forward Deployed Engineer (FDE) is een software-engineer die direct binnen het team van een klant werkt om een product of AI-platform om te zetten in een werkende oplossing voor die klant.",
    certificationItem: "{name} ({issuer})",
    courseHours: "{title} ({hours} uur)",
    about: [
      {
        question: "Wat is een Forward Deployed Engineer?",
        answer:
          "{definition} Een FDE bepaalt samen met gebruikers de reikwijdte van het probleem, bouwt en integreert de software en blijft betrokken tot na de uitrol in productie, met een combinatie van full-stack-, cloud- en klantgerichte vaardigheden.",
      },
      {
        question: "Wat doet Rudresh Oza?",
        answer:
          "{name} is {role} in {location}. Rudresh bouwt Generative AI-agents met LangChain en LangGraph, full-stack webapps met React, Node.js en FastAPI en cloudplatforms op AWS en Azure, voor klanten zoals {clients}.",
      },
      {
        question: "Hoeveel ervaring heeft Rudresh Oza?",
        answer:
          "{name} heeft {years} jaar professionele ervaring in software-engineering sinds {year}, bij HornBlower Encore Studio, RevDau Industries, Celebal Technologies en als freelancer. Daarnaast trainde Rudresh gedurende {trainingYears} jaar {students}+ studenten en professionals.",
      },
      {
        question: "Welke certificeringen heeft Rudresh Oza?",
        answer: "{name} heeft {count} controleerbare certificeringen: {list}.",
      },
    ],
    contact: [
      {
        question: "Is Rudresh Oza beschikbaar voor remote werk?",
        answer:
          "Ja. {name} staat open voor internationale remote opdrachten en werkt vanuit {location} in tijdzone {timezone}. Er is geleverd aan klanten in elf landen, en ook on-site werk in Jaipur is mogelijk.",
      },
      {
        question: "Waarvoor kan ik contact opnemen met Rudresh Oza?",
        answer:
          "Voor Forward Deployed Engineer-rollen bij internationale teams, GenAI-agent- en RAG-projecten, full-stack web- en mobiele apps, cloudplatforms op AWS en Azure, data-engineering met Databricks en bedrijfs- of campustraining.",
      },
      {
        question: "Hoe neem ik contact op met Rudresh Oza?",
        answer:
          "Stuur een e-mail naar {email}, gebruik het contactformulier op deze pagina (dat opent een concept in uw e-mailapp) of stuur een bericht via LinkedIn. Vermeld bij voorkeur de functie of het project, de planning en de teamgrootte, zodat Rudresh gericht kan antwoorden.",
      },
    ],
    training: [
      {
        question: "Welke trainingsvormen biedt Rudresh Oza aan?",
        answer:
          "Rudresh biedt {count} vormen aan: {list}. De cursussen zijn online of on-site te volgen en zijn gebaseerd op echt klantwerk in productie, niet op demo’s.",
      },
      {
        question: "Hoe lang duren de cursussen?",
        answer:
          "De {count} kerncursussen duren van {min} tot {max} uur: {list}.",
      },
      {
        question: "Hoe boek ik een training voor een team of campus?",
        answer:
          "Stuur een trainingsaanvraag per e-mail of gebruik de contactpagina met uw doelgroep, doelen en gewenste vorm. Rudresh stelt de passende cursusopzet en modules voor uw groep voor.",
      },
    ],
  },

  roles: {
    contact: "Neem contact op",
    seeCaseStudies: "Bekijk de casestudy’s",
    proofEyebrow: "Bewijs",
    workHeading: "Werk dat het laat zien",
    stackEyebrow: "Stack",
    stackHeading: "Waarmee ik bouw",
    whereEyebrow: "Waar",
    whereHeading: "Samenwerken met teams in de VS, het VK, Europa en China",
    whereDescription:
      "Klantwerk is in al deze regio’s geleverd en ik werk remote vanuit Jaipur, India, in IST (UTC+5:30).",
    credentialsEyebrow: "Certificaten",
    credentialsHeading: "Gecontroleerde certificeringen",
    verify: "Certificaat controleren",
    alsoTeach: "Ik geef hier ook training in: zie de cursus {course}.",
    faqEyebrow: "Vragen over inhuren",
    faqTitle: "Een {role} inhuren",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Forward Deployed Engineer inhuren",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza werkt zo vanuit {location}: binnen het team van de klant, van het eerste gesprek tot productie, met het bouwen van GenAI-agents, full-stack producten en cloudplatforms. Klantwerk besloeg de Verenigde Staten, het Verenigd Koninkrijk, Europa en China.",
      leadQuestion: "Wat is een Forward Deployed Engineer?",
      leadAnswer:
        "{definition} Rudresh Oza bepaalt samen met gebruikers de reikwijdte van het probleem, bouwt en integreert de software en blijft betrokken tot na de uitrol in productie.",
    },
    genai: {
      label: "GenAI Developer",
      eyebrow: "GenAI-developer inhuren",
      title: "GenAI Developer",
      occupation: "Generative AI-developer",
      intro:
        "Rudresh Oza bouwt Generative AI-agents met LangChain en LangGraph: agents met gekoppelde tools, geheugen, checkpointed state, gestructureerde output en getraceerde uitvoering. Werkt vanuit {location} met teams in de Verenigde Staten, het Verenigd Koninkrijk, Europa en China.",
      leadQuestion: "Wat bouwt Rudresh Oza als GenAI-developer?",
      leadAnswer:
        "Agents met gekoppelde tools in LangChain en LangGraph, met geheugen, checkpointed state, gestructureerde output en getraceerde uitvoering. Voorbeelden: {examples}.",
    },
    fullstack: {
      label: "Full-Stack Developer",
      eyebrow: "Full-stack developer inhuren",
      title: "Full-Stack Developer",
      occupation: "Full-Stack Developer",
      intro:
        "Rudresh Oza is full-stack developer met {years} jaar ervaring: interfaces in React en Next.js, services in Node.js en FastAPI en cloudplatforms op Azure en AWS. Het werk omvat transfer en split voor {clients}+ klanten, analytische dashboards en AI-functies. Werkt remote vanuit {location} met teams in de Verenigde Staten, het Verenigd Koninkrijk, Europa en China.",
      leadQuestion: "Wat bouwt Rudresh Oza als full-stack developer?",
      leadAnswer:
        "Interfaces in React en Next.js, services in Node.js en FastAPI en cloudplatforms op Azure en AWS. Voorbeelden: {examples}.",
    },
    regionQuestion:
      "Werkt Rudresh Oza met teams in de VS, het VK, Europa en China?",
    regionAnswer:
      "Ja. Klantwerk besloeg {countries}, en {availability}. Rudresh is gevestigd in {location}, in tijdzone {timezone}.",
    projectsQuestion: "Welke projecten laten het werk als {occupation} zien?",
    projectsAnswer:
      "{examples}. Elk project heeft een casestudy met de architectuur en Rudreshs bijdrage.",
    hireQuestion: "Hoe kan ik Rudresh Oza inhuren als {occupation}?",
    hireAnswer:
      "Stuur een e-mail naar {email}, gebruik de contactpagina of stuur een bericht via LinkedIn. Vermeld bij voorkeur de functie of het project, de planning en de teamgrootte, zodat Rudresh gericht kan antwoorden.",
  },

  testimonials: {
    heading: "Referenties",
    carousel: "Referenties",
    slide: "Referentie {n} van {total}",
    show: "Referentie {n} van {total} tonen",
    previous: "Vorige referentie",
    next: "Volgende referentie",
    showing: "Referentie {n} van {total} wordt getoond",
    quotesNotice:
      "Citaten worden getoond in de taal waarin ze zijn geschreven (Engels).",
  },

  share: {
    site: "Deze site delen",
    app: "{app} delen",
    shareOn: "Delen via",
    copied: "Link gekopieerd. Plak hem in een {target}-chat.",
    copyManually: "Kopieer deze link: {url}",
  },

  errors: {
    notFoundTitle: "Pagina niet gevonden",
    notFoundBody: "De pagina die u zoekt bestaat niet of is verplaatst.",
    goHome: "Naar de startpagina",
    errorTitle: "Deze pagina kon niet worden geladen",
    errorBody:
      "Er is iets misgegaan aan onze kant. Vernieuw de pagina of ga terug naar de startpagina.",
    tryAgain: "Opnieuw proberen",
  },

  seo: {
    siteDescription:
      "Rudresh Oza is Forward Deployed Engineer (FDE) in Jaipur, India en bouwt full-stack apps, cloudplatforms op Azure en AWS en Generative AI-agentsystemen.",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE), Cloud & GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer & GenAI-developer",
        description:
          "Huur Rudresh Oza in: Forward Deployed Engineer in Jaipur, India die GenAI-agents, full-stack apps en AWS- en Azure-cloudplatforms bouwt voor remote teams.",
      },
      "/about": {
        title: "Over Rudresh Oza — Full-stack, cloud & GenAI-engineer",
        description:
          "Maak kennis met Rudresh Oza, productgerichte Forward Deployed Engineer in Jaipur, India met {years} jaar ervaring in webapps, cloudplatforms en AI-producten.",
      },
      "/projects": {
        title: "Projecten en casestudy’s — GenAI, cloud, web | Rudresh Oza",
        description:
          "Casestudy’s van Rudresh Oza: AI-agents voor de muzieksector, een supply chain digital twin, boekingsplatforms, mobiele apps met on-device ML en Next.js-sites.",
      },
      "/training": {
        title: "GenAI-, full-stack- en Databricks-training | Rudresh Oza",
        description:
          "Bedrijfstraining en online cursussen van Rudresh Oza in Jaipur, India: GenAI, full stack, backend, cloud, Databricks en Forward Deployed Engineering.",
      },
      "/contact": {
        title: "Contact en inhuren: Rudresh Oza — remote developer, India",
        description:
          "Neem contact op met Rudresh Oza om een remote GenAI-, full-stack- of clouddeveloper in te huren, training te boeken of een FDE-rol te bespreken.",
      },
      "/forward-deployed-engineer": {
        title: "Forward Deployed Engineer (FDE) inhuren | Rudresh Oza",
        description:
          "Huur Rudresh Oza in, Forward Deployed Engineer in Jaipur, India die GenAI-agents en cloudplatforms bouwt voor teams in de VS, het VK, Europa en China.",
      },
      "/genai-developer": {
        title: "GenAI-developer inhuren: LangGraph-agents | Rudresh Oza",
        description:
          "Huur Rudresh Oza in, GenAI-developer die LangChain- en LangGraph-agents bouwt met RAG en tracing, voor teams in de VS, het VK, Europa en China.",
      },
      "/full-stack-developer": {
        title: "Full-stack developer inhuren: React & Node | Rudresh Oza",
        description:
          "Huur Rudresh Oza in, full-stack developer voor React, Next.js, Node.js, FastAPI, AWS en Azure, remote werkend met teams in de VS, het VK, Europa en China.",
      },
    },
  },
};
