import type { Messages } from "./en";

export const sv: Messages = {
  site: {
    availability: "Öppen för internationella distansuppdrag",
    location: "Jaipur, Indien",
    countries: {
      US: "USA",
      CA: "Kanada",
      UK: "Storbritannien",
      DE: "Tyskland",
      CH: "Schweiz",
      SE: "Sverige",
      CN: "Kina",
      AU: "Australien",
      SG: "Singapore",
      NZ: "Nya Zeeland",
      IN: "Indien",
    },
    regions: {
      "United States": "USA",
      Canada: "Kanada",
      "United Kingdom": "Storbritannien",
      Europe: "Europa",
      China: "Kina",
      "Asia-Pacific": "Asien och Stillahavsområdet",
      India: "Indien",
    },
  },

  nav: {
    "/": {
      label: "Hem",
      summary: "Forward Deployed Engineer · Cloud & GenAI",
    },
    "/about": { label: "Om mig", summary: "Ingenjören bakom arbetet" },
    "/expertise": { label: "Kompetens", summary: "Färdigheter i hela stacken" },
    "/experience": {
      label: "Erfarenhet",
      summary: "{years} år i ingenjörsroller",
    },
    "/projects": {
      label: "Projekt",
      summary: "Fallstudier och skarpt kundarbete",
    },
    "/snugbox": {
      label: "Snugbox",
      summary: "Min Android-app för att spara länkar",
    },
    "/split-money": {
      label: "Split Money",
      summary: "Min Android-app för att dela resekostnader",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "CV-byggare & mallar",
    },
    "/certifications": {
      label: "Certifieringar",
      summary: "Verifierade meriter",
    },
    "/training": { label: "Utbildning", summary: "Kurser jag håller" },
    "/contact": { label: "Kontakt", summary: "Starta ett samtal" },
    "/accessibility": {
      label: "Tillgänglighet",
      summary: "Läsinställningar och tillgänglighetsredogörelse",
    },
    "/account": {
      label: "Konto",
      summary: "Din profil och sparade CV:n",
    },
  },

  chrome: {
    skipToContent: "Hoppa till huvudinnehållet",
    homeLabel: "Rudresh Oza, startsida",
    letsTalk: "Hör av dig",
    search: "Sök",
    searchSite: "Sök på webbplatsen",
    downloadResume: "Ladda ner CV",
    downloadResumePdf: "Ladda ner CV (PDF)",
    emailRudresh: "Mejla Rudresh",
    backToTop: "Till toppen",
    hire: "Anlita:",
    hireByRole: "Anlita efter roll",
    otherRoles: "Andra roller",
    also: "Även:",
    madeWith: "Gjord med",
    love: "kärlek",
    inIndia: "i Indien",
    footerTagline:
      "Jag bygger genomtänkt mjukvara, intelligenta system och skalbara digitala produkter.",
    mainNavigation: "Huvudnavigering",
    mobileNavigation: "Mobilnavigering",
    menu: "Meny",
    openMenu: "Öppna menyn",
    closeMenu: "Stäng menyn",
    previewTitle: "Förhandsvisning: {page}",
    youAreHere: "Du är här",
    switchToLight: "Byt till ljust läge",
    switchToDark: "Byt till mörkt läge",
    language: "Språk",
    languageMenu: "Välj språk",
    currentLanguage: "Aktuellt språk: {language}",
    englishOnlyNotice:
      "Det detaljerade innehållet på den här sidan finns bara på engelska.",
    opensInNewTab: "(öppnas i en ny flik)",
    translationNote:
      "Översatt med hjälp av AI. Den engelska versionen är originalet.",
    googleTranslate: "Fler språk (Google Översätt)",
    googleTranslateNote:
      "Maskinöversättning av Google. Den kan vara felaktig, och sidan öppnas i Googles översättningstjänst.",
  },

  palette: {
    placeholder: "Sök sidor, projekt, kurser, certifieringar…",
    empty: "Inga träffar. Prova “GenAI”, “Databricks” eller “kontakt”.",
    groups: {
      MostLoving: "Mest älskade produkt",
      Pages: "Sidor",
      Projects: "Projekt",
      Courses: "Kurser",
      Certifications: "Certifieringar",
      Actions: "Åtgärder",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "Anlita {role}",
    toggleTheme: "Växla tema",
    copyEmail: "Kopiera e-postadress",
    copied: "Kopierade {email}",
    emailIs: "E-post: {email}",
    opensInNewTab: "öppnas i en ny flik",
    navigate: "navigera",
    open: "öppna",
    close: "stäng",
    signIn: "Logga in med Google",
    signOut: "Logga ut",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "som bygger GenAI-agenter, appar och molnplattformar",
    description:
      "Jag arbetar inne i kundteam, från första samtalet till produktion: just nu som frilansare med AI-lösningar för leveranskedjor, och tidigare med transfer och split i Anchors bokningsplattform, som används av {clients}+ kunder",
    exploreWork: "Utforska mitt arbete",
    highlights: "Professionella höjdpunkter",
    portraitAlt: "Rudresh Oza",
    facts: [
      { label: "År som professionell ingenjör", context: "Sedan 2020" },
      {
        label: "Kunder som använder transfer & split",
        context: "Fullstack · Anchor",
      },
      {
        label: "Inlösentransaktioner på sex månader",
        context: "Effekt på produkten",
      },
      {
        label: "Snabbare transfer & split-transaktioner",
        context: "Prestanda",
      },
      {
        label: "Studenter utbildade i fullstack och GenAI",
        context: "Utbildning · 5 år",
      },
    ],
  },

  work: {
    selectedHeading: "Utvalda arbeten",
    selectedDescription:
      "Tre av {count} projekt, vart och ett med sin arkitektur och det anropsflöde det kör",
    viewAll: "Visa alla projekt ({count})",
    galleryHeading: "Projekt och fallstudier",
    galleryDescription: "{count} projekt, med kunder som {clients}",
    caseStudies: "Fallstudier",
    liveProducts: "Skarpa produkter",
    categoriesLabel: "Projektkategorier",
    categories: {
      All: "Alla",
      "Full Stack": "Fullstack",
      Mobile: "Mobil",
      Web: "Webb",
      Cloud: "Moln",
      GenAI: "GenAI",
      "Data Engineering": "Datateknik",
    },
    categoryCard: {
      GenAI: "Generativ AI",
      Cloud: "Moln och teknik",
    },
    projectOne: "{count} projekt",
    projectMany: "{count} projekt",
    inCategory: "i {category}",
    moreTech: "fler tekniker",
    client: "Kund",
    requestFlow: "{title}: anropsflöde",
    exploreCaseStudy: "Utforska fallstudien",
    exploreCaseStudyAria: "Utforska fallstudien: {title}",
    caseStudy: "Fallstudie",
    live: "Live",
    liveAria: "{label} för {title} (öppnas i en ny flik)",
    companyWebsites: "Företagswebbplatser",
    empty: "Inga projekt i den här kategorin ännu.",
    showAll: "Visa alla projekt",
    illustrative: "Illustrativ arkitektur",
    layersHeading: "Lagren jag bygger i",
    layersHint: "Välj ett lager för att se vad jag gör där",
    layersLabel: "Tekniska lager",
    layersLine1: "Ett system.",
    layersLine2: "Många möjligheter.",
    layersCaption: "Fullstack · Moln · AI · Data",
  },

  globe: {
    heading: "Kunder i elva länder",
    description:
      "Inklusive nio städer i Indien. Välj en plats för att vrida jordklotet dit.",
    countriesLabel: "Kundländer",
    earthAlt: "Jordklot som visar kontinenterna",
    canvasLabel: "Jorden med markeringar för kundländer; {country} är vald",
    pause: "Pausa jordklotets rotation",
    resume: "Återuppta jordklotets rotation",
    credit: "Jordbilder: NASA Earth Observatory",
  },

  collab: {
    description:
      "Jag är baserad i {location}, tidszon {timezone}, med kunder i elva länder. Skicka en roll, en projektbeskrivning eller en fråga.",
    contact: "Kontakta mig",
    downloadResume: "Ladda ner CV",
    linkedin: "Anslut på LinkedIn",
  },

  about: {
    howIWork: "Så arbetar jag",
    hireAs:
      "Anlita mig som {fde}, {genai} eller {fullstack} för team i USA, Storbritannien, Europa och Kina.",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "GenAI-utvecklare",
      fullstack: "fullstackutvecklare",
    },
    paragraph1:
      "Jag heter Rudresh och är mjukvaruutvecklare med {years} års erfarenhet av att bygga webbapplikationer, affärssystem, molnbaserade plattformar och AI-drivna lösningar.",
    paragraph2:
      "Mitt arbete täcker hela utvecklingscykeln, från gränssnitt och backend-tjänster till AI-flöden och förbättrad driftsäkerhet i produktion.",
    paragraph3:
      "Jag gillar att lösa komplexa problem, skapa underhållbara arkitekturer och samarbeta med distribuerade team för att leverera produkter som ger verkligt affärsvärde.",
    moreAboutMe: "Mer om mig",
    principles: [
      {
        title: "Skalbart från grunden",
        text: "Bygg underhållbara system som utvecklas i takt med affärsbehoven.",
      },
      {
        title: "AI med ett syfte",
        text: "Använd språkmodeller och agentbaserade flöden för att lösa praktiska problem.",
      },
      {
        title: "Pålitligt i produktion",
        text: "Prioritera observerbarhet, prestanda och driftsäkerhet.",
      },
      {
        title: "Ansvar bortom koden",
        text: "Bidra inom arkitektur, implementation, driftsättning och förbättring.",
      },
    ],
    eyebrow: "Människan bakom koden",
    title: "Ingenjörskonst med produkttänk.",
    description:
      "Genomtänkt arkitektur, praktisk AI och ansvar från första idén till produktion.",
    figure: "Fig. 01 — Porträtt",
    illustrated: "Illustrerad",
    portraitAlt: "Illustrerat porträtt av Rudresh Oza",
    hubYears: "{years} år",
    hubCaption: "Cloud & GenAI",
    philosophyEyebrow: "Ingenjörsfilosofi",
    philosophyHeading: "Enkelhet. Skala. Effekt.",
    philosophy: [
      {
        title: "Arkitektur före komplexitet",
        text: "Välj rätt abstraktionsnivå och designa för underhållbarhet.",
      },
      {
        title: "Prestanda som funktion",
        text: "Bygg responsiva applikationer med effektiva API:er, dataåtkomst och rendering.",
      },
      {
        title: "Intelligenta system, praktiska resultat",
        text: "Använd AI när den löser ett verkligt affärsproblem.",
      },
      {
        title: "Ansvar från start till produktion",
        text: "Ta ansvar för kvalitet, testning, observerbarhet, driftsättning och vidareutveckling.",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "Karriär",
      title: "Erfarenhet av att bygga och utveckla mjukvara.",
      description:
        "{years} års ingenjörsansvar och {students}+ utbildade studenter, från kundvända webbupplevelser till molnplattformar och intelligenta agenter. {definition}",
    },
    certifications: {
      eyebrow: "Meriter",
      title: "Certifierad inom moln, data och AI.",
      description:
        "Branschcertifieringar som styrker det praktiska utvecklingsarbetet, alla verifierbara hos utfärdaren.",
    },
    training: {
      eyebrow: "Utbildning och mentorskap",
      title: "Jag lär ut det jag bygger i produktion.",
      description:
        "{students}+ studenter och yrkesverksamma utbildade under {trainingYears} år i fullstack-webbutveckling och generativ AI, med särskilda spår inom backend och databasdesign, molninfrastruktur, Databricks och Forward Deployed Engineering.",
    },
    accessibility: {
      eyebrow: "Tillgänglighet",
      title: "Läs sidan på ditt sätt.",
      description:
        "Justera textstorlek, kontrast, rörelse och typsnitt. Ändringarna gäller direkt på alla sidor och sparas på den här enheten.",
    },
  },

  a11y: {
    displayHeading: "Visningsinställningar",
    savedNote:
      "Sparas bara i den här webbläsaren; ingenting skickas någonstans.",
    textSize: "Textstorlek",
    sizes: { default: "Standard", large: "Stor", larger: "Större" },
    settings: {
      reduceMotion: {
        label: "Minska rörelse",
        description:
          "Stoppar det roterande jordklotet, linjerna som ritas vid scrollning, bilen som kör, hovringseffekter och temabytets övergång.",
      },
      highContrast: {
        label: "Hög kontrast",
        description:
          "Mörkare text, tydligare kantlinjer och heltäckande ytor i både ljust och mörkt tema.",
      },
      readableFont: {
        label: "Lättläst typsnitt",
        description:
          "Byter till Atkinson Hyperlegible, framtaget för läsare med nedsatt syn, med luftigare avstånd.",
      },
      underlineLinks: {
        label: "Understrukna länkar",
        description:
          "Stryker under länkar i löpande text så att de inte bara förlitar sig på färg.",
      },
    },
    deviceMotion:
      "Din enhet ber redan om minskad rörelse, så den är alltid påslagen.",
    reset: "Återställ till standard",
    savedStatus: "Sparat på den här enheten.",
    resetStatus: "Inställningarna är återställda till standard.",
    statementEyebrow: "Tillgänglighetsredogörelse",
    statementHeading: "Vad webbplatsen redan gör.",
    features: [
      {
        title: "Tangentbordsnavigering",
        detail:
          "Länkar, knappar och kontroller nås med Tab och visar en tydlig fokusmarkering.",
      },
      {
        title: "Kommandopalett",
        detail:
          "Tryck på ⌘K eller Ctrl+K för att söka och hoppa till valfri sida, projekt, kurs eller certifiering.",
      },
      {
        title: "Din rörelseinställning",
        detail:
          "Om din enhet ber om minskad rörelse stannar animationerna utan att du behöver ändra något här.",
      },
      {
        title: "Diskret dekoration",
        detail:
          "Dekorativa linjer, diagram och ikoner är dolda för skärmläsare, och knappar med bara en ikon har etiketter.",
      },
      {
        title: "Ljust och mörkt tema",
        detail:
          "Byt tema i sidhuvudet eller i kommandopaletten; ditt val sparas på den här enheten.",
      },
      {
        title: "Hoppa-länk",
        detail:
          "Det första som får fokus när du trycker på Tab är en länk som hoppar förbi sidhuvudet till huvudinnehållet.",
      },
      {
        title: "Språk",
        detail:
          "Webbplatsen finns på {count} språk, som du byter i sidhuvudet eller sidfoten. Varje sida anger sitt språk så att skärmläsare uttalar den rätt, och innehåll som bara finns på engelska markeras som engelska på en översatt sida.",
      },
    ],
    feedback:
      "Hittade du något som är svårt att använda? {link} så tittar jag på det.",
    feedbackLink: "Mejla {email}",
    feedbackSubject: "Synpunkter på tillgänglighet",
  },

  experienceExtras: {
    education: "Utbildning",
    degree: "Teknologie kandidat · Datavetenskap",
    trainingEyebrow: "Utbildning och mentorskap",
    studentsTrained: "Utbildade studenter",
    viewTraining: "Visa utbildning och kurser",
  },

  contact: {
    eyebrow: "Hör av dig",
    title: "Låt oss bygga något som betyder något.",
    description:
      "Har du ett uppdrag som rör fullstackutveckling, molnplattformar, generativ AI eller datasystem? Jag tar gärna kontakt.",
    heading: "Ett samtal är en bra början.",
    intro:
      "Jag är intresserad av internationella distansteam som värdesätter teknisk kvalitet, ansvarstagande, samarbete och ständigt lärande.",
    downloadResume: "Ladda ner CV",
    nameLabel: "Namn",
    namePlaceholder: "Ditt namn",
    emailLabel: "Jobbmejl",
    emailPlaceholder: "du@foretag.se",
    subjectLabel: "Ämne",
    subjectPlaceholder: "Ett uppdrag att bygga tillsammans",
    messageLabel: "Meddelande",
    messagePlaceholder: "Berätta om ditt team eller projekt…",
    errorName: "Ange ditt namn.",
    errorEmail: "Ange en giltig e-postadress.",
    errorSubject: "Ange ett ämne.",
    errorMessage: "Skriv ditt meddelande.",
    signIn: "Logga in med Google",
    signInPrompt: "för att fylla i ditt namn och din e-postadress.",
    draftNote:
      "Öppnar ett utkast i din e-postapp. Meddelandet skickas först när du skickar mejlet.",
    submit: "Öppna e-postutkast",
    submitting: "Öppnar utkast…",
    draftReady:
      "Ditt e-postutkast är klart. Skicka det från din e-postapp för att slutföra meddelandet.",
    draftFailed: "Det gick inte att öppna din e-postapp. Mejla {email} direkt.",
  },

  faq: {
    eyebrow: "Frågor",
    title: "Vanliga frågor",
    fdeDefinition:
      "En Forward Deployed Engineer (FDE) är en mjukvaruutvecklare som arbetar direkt inne i kundens team för att göra en produkt eller AI-plattform till en fungerande lösning för just den kunden.",
    certificationItem: "{name} ({issuer})",
    courseHours: "{title} ({hours} timmar)",
    about: [
      {
        question: "Vad är en Forward Deployed Engineer?",
        answer:
          "{definition} En FDE avgränsar problemet tillsammans med användarna, bygger och integrerar mjukvaran och finns kvar genom lanseringen i produktion, med en kombination av fullstack-, moln- och kundnära färdigheter.",
      },
      {
        question: "Vad gör Rudresh Oza?",
        answer:
          "{name} är {role} i {location} och bygger agenter med generativ AI i LangChain och LangGraph, fullstack-webbappar med React, Node.js och FastAPI samt molnplattformar på AWS och Azure, för kunder som {clients}.",
      },
      {
        question: "Hur mycket erfarenhet har Rudresh Oza?",
        answer:
          "{name} har {years} års professionell mjukvaruutveckling sedan {year}, hos HornBlower Encore Studio, RevDau Industries, Celebal Technologies och som frilansare. Vid sidan av det har {trainingYears} år gått åt till att utbilda {students}+ studenter och yrkesverksamma.",
      },
      {
        question: "Vilka certifieringar har Rudresh Oza?",
        answer: "{name} har {count} verifierbara certifieringar: {list}.",
      },
    ],
    contact: [
      {
        question: "Är Rudresh Oza tillgänglig för distansarbete?",
        answer:
          "Ja. {name} är öppen för internationella distansuppdrag och arbetar från {location}, tidszon {timezone}. Uppdrag har levererats till kunder i elva länder, och arbete på plats i Jaipur är också möjligt.",
      },
      {
        question: "Vad kan jag kontakta Rudresh Oza om?",
        answer:
          "Roller som Forward Deployed Engineer i internationella team, projekt med GenAI-agenter och RAG, fullstack-webb- och mobilappar, molnplattformar på AWS och Azure, datateknik med Databricks samt företags- och campusutbildning.",
      },
      {
        question: "Hur kontaktar jag Rudresh Oza?",
        answer:
          "Mejla {email}, använd kontaktformuläret på den här sidan (det öppnar ett utkast i din e-postapp) eller skriv på LinkedIn. Ange gärna roll eller projekt, tidsplan och teamstorlek, så kan Rudresh svara konkret.",
      },
    ],
    training: [
      {
        question: "Vilka utbildningsformat erbjuder Rudresh Oza?",
        answer:
          "Rudresh erbjuder {count} format: {list}. Kurserna ges online eller på plats, och varje kurs bygger på arbete i skarpa kundprojekt snarare än på demos.",
      },
      {
        question: "Hur långa är kurserna?",
        answer:
          "De {count} huvudkurserna är mellan {min} och {max} timmar långa: {list}.",
      },
      {
        question: "Hur bokar jag utbildning för ett team eller en campus?",
        answer:
          "Skicka en utbildningsförfrågan per e-post eller använd kontaktsidan och beskriv din målgrupp, dina mål och önskat format. Rudresh föreslår kursupplägg och moduler som passar din grupp.",
      },
    ],
  },

  roles: {
    contact: "Kontakta mig",
    seeCaseStudies: "Se fallstudierna",
    proofEyebrow: "Bevis",
    workHeading: "Arbeten som visar det",
    stackEyebrow: "Stack",
    stackHeading: "Det jag bygger med",
    whereEyebrow: "Var",
    whereHeading: "Jag arbetar med team i USA, Storbritannien, Europa och Kina",
    whereDescription:
      "Kunduppdrag har levererats i dessa regioner, och jag arbetar på distans från Jaipur, Indien, i IST (UTC+5:30).",
    credentialsEyebrow: "Meriter",
    credentialsHeading: "Verifierade certifieringar",
    verify: "Verifiera certifiering",
    alsoTeach: "Jag håller också kurser i detta: se kursen {course}.",
    faqEyebrow: "Frågor vid anställning",
    faqTitle: "Anlita {role}",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Anlita en Forward Deployed Engineer",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza arbetar så från {location}: inne i kundens team, från första samtalet till produktion, med GenAI-agenter, fullstack-produkter och molnplattformar. Kunduppdragen har omfattat USA, Storbritannien, Europa och Kina.",
      leadQuestion: "Vad är en Forward Deployed Engineer?",
      leadAnswer:
        "{definition} Rudresh Oza avgränsar problemet tillsammans med användarna, bygger och integrerar mjukvaran och finns kvar genom lanseringen i produktion.",
    },
    genai: {
      label: "GenAI-utvecklare",
      eyebrow: "Anlita en GenAI-utvecklare",
      title: "GenAI-utvecklare",
      occupation: "utvecklare av generativ AI",
      intro:
        "Rudresh Oza bygger agenter med generativ AI i LangChain och LangGraph: verktygskopplade agenter med minne, checkpointat tillstånd, strukturerade svar och spårbar körning. Arbetet sker från {location} tillsammans med team i USA, Storbritannien, Europa och Kina.",
      leadQuestion: "Vad bygger Rudresh Oza som GenAI-utvecklare?",
      leadAnswer:
        "Verktygskopplade agenter med LangChain och LangGraph, med minne, checkpointat tillstånd, strukturerade svar och spårbar körning. Exempel: {examples}.",
    },
    fullstack: {
      label: "Fullstackutvecklare",
      eyebrow: "Anlita en fullstackutvecklare",
      title: "Fullstackutvecklare",
      occupation: "fullstackutvecklare",
      intro:
        "Rudresh Oza är fullstackutvecklare med {years} års erfarenhet: gränssnitt i React och Next.js, tjänster i Node.js och FastAPI samt molnplattformar på Azure och AWS. Arbetet omfattar transfer och split för {clients}+ kunder, analysdashboards och AI-funktioner. Arbetet sker på distans från {location} tillsammans med team i USA, Storbritannien, Europa och Kina.",
      leadQuestion: "Vad bygger Rudresh Oza som fullstackutvecklare?",
      leadAnswer:
        "Gränssnitt i React och Next.js, tjänster i Node.js och FastAPI samt molnplattformar på Azure och AWS. Exempel: {examples}.",
    },
    regionQuestion:
      "Arbetar Rudresh Oza med team i USA, Storbritannien, Europa och Kina?",
    regionAnswer:
      "Ja. Kunduppdrag har omfattat {countries}. Tillgänglighet: {availability}. Arbetsplats: {location}, tidszon {timezone}.",
    projectsQuestion: "Vilka projekt visar arbetet som {occupation}?",
    projectsAnswer:
      "{examples}. Vart och ett har en fallstudie med arkitekturen och Rudreshs bidrag.",
    hireQuestion: "Hur kan jag anlita Rudresh Oza som {occupation}?",
    hireAnswer:
      "Mejla {email}, använd kontaktsidan eller skriv på LinkedIn. Ange gärna roll eller projekt, tidsplan och teamstorlek, så kan Rudresh svara konkret.",
  },

  testimonials: {
    heading: "Omdömen",
    carousel: "Omdömen",
    slide: "Omdöme {n} av {total}",
    show: "Visa omdöme {n} av {total}",
    previous: "Föregående omdöme",
    next: "Nästa omdöme",
    showing: "Visar omdöme {n} av {total}",
    quotesNotice: "Citaten visas på originalspråket, engelska.",
  },

  share: {
    site: "Dela webbplatsen",
    app: "Dela {app}",
    shareOn: "Dela på",
    copied: "Länken är kopierad. Klistra in den i en {target}-chatt.",
    copyManually: "Kopiera den här länken: {url}",
  },

  errors: {
    notFoundTitle: "Sidan hittades inte",
    notFoundBody: "Sidan du letar efter finns inte eller har flyttats.",
    goHome: "Till startsidan",
    errorTitle: "Sidan kunde inte laddas",
    errorBody:
      "Något gick fel hos oss. Du kan prova att ladda om sidan eller gå tillbaka till startsidan.",
    tryAgain: "Försök igen",
  },

  seo: {
    siteDescription:
      "Rudresh Oza är Forward Deployed Engineer (FDE) i Jaipur, Indien och bygger fullstack-appar, molnplattformar på Azure och AWS samt agentsystem med generativ AI.",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE), Cloud & GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer & GenAI-utvecklare",
        description:
          "Anlita Rudresh Oza, Forward Deployed Engineer i Jaipur, Indien, som bygger GenAI-agenter, fullstack-appar och molnplattformar på AWS och Azure för distansteam.",
      },
      "/about": {
        title: "Om Rudresh Oza — fullstack-, moln- och GenAI-utvecklare",
        description:
          "Möt Rudresh Oza, produktorienterad Forward Deployed Engineer i Jaipur, Indien, med {years} års erfarenhet av webbappar, molnplattformar och AI-drivna produkter.",
      },
      "/projects": {
        title: "Projekt och fallstudier — GenAI, moln, webb | Rudresh Oza",
        description:
          "Fallstudier av Rudresh Oza: AI-agenter för musik, digital tvilling för leveranskedjor, bokningsplattformar, mobilappar med ML på enheten, Next.js-sajter.",
      },
      "/training": {
        title: "Utbildning i GenAI, fullstack och Databricks | Rudresh Oza",
        description:
          "Företagsutbildning och onlinekurser av Rudresh Oza i Jaipur, Indien: GenAI, fullstack, backend, moln, Databricks och Forward Deployed Engineering.",
      },
      "/contact": {
        title: "Kontakta och anlita Rudresh Oza — distansutvecklare",
        description:
          "Kontakta Rudresh Oza för att anlita en distansutvecklare inom GenAI, fullstack eller moln, boka företagsutbildning eller prata om FDE-roller.",
      },
      "/forward-deployed-engineer": {
        title: "Anlita Forward Deployed Engineer (FDE) | Rudresh Oza",
        description:
          "Anlita Rudresh Oza, Forward Deployed Engineer i Jaipur, Indien, som bygger GenAI-agenter och molnplattformar för team i USA, Storbritannien, Europa och Kina.",
      },
      "/genai-developer": {
        title: "Anlita GenAI-utvecklare: LangGraph-agenter | Rudresh Oza",
        description:
          "Anlita Rudresh Oza, GenAI-utvecklare som bygger agenter med LangChain och LangGraph, RAG och tracing, för team i USA, Storbritannien, Europa och Kina.",
      },
      "/full-stack-developer": {
        title: "Anlita fullstackutvecklare: React & Node | Rudresh Oza",
        description:
          "Anlita Rudresh Oza, fullstackutvecklare inom React, Next.js, Node.js, FastAPI, AWS och Azure, på distans med team i USA, Storbritannien, Europa och Kina.",
      },
    },
  },
};
