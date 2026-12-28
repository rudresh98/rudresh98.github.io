import type { Messages } from "./en";

export const it: Messages = {
  site: {
    availability: "Disponibile per opportunità remote internazionali",
    location: "Jaipur, India",
    countries: {
      US: "Stati Uniti",
      CA: "Canada",
      UK: "Regno Unito",
      DE: "Germania",
      CH: "Svizzera",
      SE: "Svezia",
      CN: "Cina",
      AU: "Australia",
      SG: "Singapore",
      NZ: "Nuova Zelanda",
      IN: "India",
    },
    regions: {
      "United States": "Stati Uniti",
      Canada: "Canada",
      "United Kingdom": "Regno Unito",
      Europe: "Europa",
      China: "Cina",
      "Asia-Pacific": "Asia-Pacifico",
      India: "India",
    },
  },

  nav: {
    "/": {
      label: "Home",
      summary: "Forward Deployed Engineer · Cloud e GenAI",
    },
    "/about": { label: "Chi sono", summary: "L'ingegnere dietro ai progetti" },
    "/expertise": {
      label: "Competenze",
      summary: "Competenze su tutto lo stack",
    },
    "/experience": {
      label: "Esperienza",
      summary: "{years} anni di ruoli ingegneristici",
    },
    "/projects": {
      label: "Progetti",
      summary: "Case study e lavori per clienti reali",
    },
    "/snugbox": {
      label: "Snugbox",
      summary: "La mia app Android per salvare link",
    },
    "/split-money": {
      label: "Split Money",
      summary: "La mia app Android per dividere le spese di viaggio",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "Creatore di CV e modelli",
    },
    "/certifications": {
      label: "Certificazioni",
      summary: "Credenziali verificabili",
    },
    "/training": { label: "Formazione", summary: "I corsi che tengo" },
    "/contact": { label: "Contatti", summary: "Iniziamo a parlare" },
    "/accessibility": {
      label: "Accessibilità",
      summary: "Preferenze di lettura e dichiarazione",
    },
    "/account": {
      label: "Account",
      summary: "Il tuo profilo e i CV salvati",
    },
  },

  chrome: {
    skipToContent: "Vai al contenuto principale",
    homeLabel: "Home di Rudresh Oza",
    letsTalk: "Parliamone",
    search: "Cerca",
    searchSite: "Cerca nel sito",
    downloadResume: "Scarica il CV",
    downloadResumePdf: "Scarica il CV (PDF)",
    emailRudresh: "Scrivi a Rudresh",
    backToTop: "Torna su",
    hire: "Assumere:",
    hireByRole: "Assumere per ruolo",
    otherRoles: "Altri ruoli",
    also: "Anche:",
    madeWith: "Realizzato con",
    love: "passione",
    inIndia: "in India",
    footerTagline:
      "Software curato, sistemi intelligenti e prodotti digitali scalabili.",
    mainNavigation: "Navigazione principale",
    mobileNavigation: "Navigazione mobile",
    menu: "Menu",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
    previewTitle: "Anteprima: {page}",
    youAreHere: "Si trova qui",
    switchToLight: "Passa al tema chiaro",
    switchToDark: "Passa al tema scuro",
    language: "Lingua",
    languageMenu: "Scegli una lingua",
    currentLanguage: "Lingua attuale: {language}",
    englishOnlyNotice:
      "I contenuti dettagliati di questa pagina sono disponibili solo in inglese.",
    opensInNewTab: "(si apre in una nuova scheda)",
    translationNote:
      "Tradotto con l'assistenza dell'AI. La versione inglese è l'originale.",
    googleTranslate: "Altre lingue (Google Traduttore)",
    googleTranslateNote:
      "Traduzione automatica di Google. Può essere imprecisa e la pagina si apre nel servizio di traduzione di Google.",
  },

  palette: {
    placeholder: "Cerca pagine, progetti, corsi, certificazioni…",
    empty: "Nessun risultato. Provare con “GenAI”, “Databricks” o “contatti”.",
    groups: {
      MostLoving: "Prodotto più amato",
      Pages: "Pagine",
      Projects: "Progetti",
      Courses: "Corsi",
      Certifications: "Certificazioni",
      Actions: "Azioni",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "Assumere un {role}",
    toggleTheme: "Cambia tema",
    copyEmail: "Copia l'email",
    copied: "Copiato {email}",
    emailIs: "Email: {email}",
    opensInNewTab: "si apre in una nuova scheda",
    navigate: "naviga",
    open: "apri",
    close: "chiudi",
    signIn: "Accedi con Google",
    signOut: "Esci",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "per agenti GenAI, app e piattaforme cloud",
    description:
      "Lavoro all'interno dei team dei clienti, dal primo confronto fino alla produzione: oggi come freelance su soluzioni di AI per la supply chain, in precedenza su transfer e split per la piattaforma di prenotazione di Anchor, usata da {clients}+ clienti",
    exploreWork: "Scopri i miei lavori",
    highlights: "Risultati professionali",
    portraitAlt: "Rudresh Oza",
    facts: [
      { label: "Anni di ingegneria professionale", context: "Dal 2020" },
      {
        label: "Clienti serviti da transfer e split",
        context: "Full stack · Anchor",
      },
      {
        label: "Transazioni di riscatto in sei mesi",
        context: "Impatto sul prodotto",
      },
      {
        label: "Transazioni di transfer e split più veloci",
        context: "Prestazioni",
      },
      {
        label: "Studenti formati in full-stack e GenAI",
        context: "Formazione · 5 anni",
      },
    ],
  },

  work: {
    selectedHeading: "Lavori selezionati",
    selectedDescription:
      "Tre progetti su {count}, ciascuno con la propria architettura e il flusso di richieste che gestisce",
    viewAll: "Vedi tutti i progetti ({count})",
    galleryHeading: "Progetti e case study",
    galleryDescription: "{count} progetti, con clienti tra cui {clients}",
    caseStudies: "Case study",
    liveProducts: "Prodotti online",
    categoriesLabel: "Categorie di progetto",
    categories: {
      All: "Tutti",
      "Full Stack": "Full Stack",
      Mobile: "Mobile",
      Web: "Web",
      Cloud: "Cloud",
      GenAI: "GenAI",
      "Data Engineering": "Data Engineering",
    },
    categoryCard: {
      GenAI: "AI generativa",
      Cloud: "Cloud e ingegneria",
    },
    projectOne: "{count} progetto",
    projectMany: "{count} progetti",
    inCategory: "in {category}",
    moreTech: "altre tecnologie",
    client: "Cliente",
    requestFlow: "{title}: flusso delle richieste",
    exploreCaseStudy: "Leggi il case study",
    exploreCaseStudyAria: "Leggi il case study: {title}",
    caseStudy: "Case study",
    live: "Online",
    liveAria: "{label} per {title} (si apre in una nuova scheda)",
    companyWebsites: "Siti aziendali",
    empty: "Ancora nessun progetto in questa categoria.",
    showAll: "Mostra tutti i progetti",
    illustrative: "Architettura illustrativa",
    layersHeading: "I livelli su cui lavoro",
    layersHint: "Selezionare un livello per vedere cosa faccio",
    layersLabel: "Livelli di ingegneria",
    layersLine1: "Un solo sistema.",
    layersLine2: "Molte possibilità.",
    layersCaption: "Full stack · Cloud · AI · Dati",
  },

  globe: {
    heading: "Clienti in undici paesi",
    description:
      "Comprese nove città in India. Selezionare un luogo per ruotare il globo fino a lì.",
    countriesLabel: "Paesi dei clienti",
    canvasLabel:
      "Terra con i segnaposto dei paesi dei clienti; selezionato: {country}",
    pause: "Metti in pausa la rotazione del globo",
    resume: "Riprendi la rotazione del globo",
    earthAlt: "La Terra con i continenti",
    credit: "Immagini della Terra: NASA Earth Observatory",
  },

  collab: {
    description:
      "Con base a {location}, fuso orario {timezone}, e clienti in undici paesi. Un ruolo, un brief di progetto o una domanda: scrivere pure.",
    contact: "Contattami",
    downloadResume: "Scarica il CV",
    linkedin: "Connettiti su LinkedIn",
  },

  about: {
    howIWork: "Come lavoro",
    hireAs:
      "Assumere Rudresh come {fde}, {genai} o {fullstack} per team negli Stati Uniti, nel Regno Unito, in Europa e in Cina.",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "sviluppatore GenAI",
      fullstack: "sviluppatore full-stack",
    },
    paragraph1:
      "Sono Rudresh, ingegnere del software con {years} anni di esperienza nello sviluppo di applicazioni web, software enterprise, piattaforme cloud e soluzioni basate sull'AI.",
    paragraph2:
      "Il mio lavoro copre l'intero ciclo di vita dell'ingegneria: dalla progettazione delle interfacce e dei servizi backend allo sviluppo di workflow di AI e al miglioramento dell'affidabilità in produzione.",
    paragraph3:
      "Mi piace risolvere problemi complessi, creare architetture manutenibili e collaborare con team distribuiti per realizzare prodotti che generano valore concreto per il business.",
    moreAboutMe: "Scopri di più su di me",
    principles: [
      {
        title: "Scalabile fin dalla progettazione",
        text: "Costruire sistemi manutenibili che evolvono insieme ai requisiti di business.",
      },
      {
        title: "AI con uno scopo",
        text: "Usare modelli linguistici e workflow agentici per risolvere problemi pratici.",
      },
      {
        title: "Affidabile in produzione",
        text: "Dare priorità a osservabilità, prestazioni e affidabilità operativa.",
      },
      {
        title: "Responsabilità oltre il codice",
        text: "Contribuire ad architettura, implementazione, rilascio e miglioramento continuo.",
      },
    ],
    eyebrow: "La persona dietro al codice",
    title: "Ingegneria con una mentalità di prodotto.",
    description:
      "Architetture curate, AI pratica e piena responsabilità dalla prima idea alla produzione.",
    figure: "Fig. 01 — Ritratto",
    illustrated: "Illustrato",
    portraitAlt: "Ritratto illustrato di Rudresh Oza",
    hubYears: "{years} anni",
    hubCaption: "Cloud e GenAI",
    philosophyEyebrow: "Filosofia di ingegneria",
    philosophyHeading: "Semplicità. Scala. Impatto.",
    philosophy: [
      {
        title: "Architettura prima della complessità",
        text: "Scegliere il giusto livello di astrazione e progettare per la manutenibilità.",
      },
      {
        title: "Le prestazioni come funzionalità",
        text: "Realizzare applicazioni reattive con API, accesso ai dati e rendering efficienti.",
      },
      {
        title: "Sistemi intelligenti, risultati pratici",
        text: "Integrare l'AI quando risolve un problema di business rilevante.",
      },
      {
        title: "Responsabilità dall'inizio alla produzione",
        text: "Curare qualità, test, osservabilità, rilascio e iterazione.",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "Carriera",
      title: "Esperienza nel creare e far evolvere software.",
      description:
        "{years} anni di responsabilità ingegneristica e oltre {students} studenti formati, dalle esperienze web rivolte ai clienti alle piattaforme cloud e agli agenti intelligenti. {definition}",
    },
    certifications: {
      eyebrow: "Credenziali",
      title: "Certificato su cloud, dati e AI.",
      description:
        "Certificazioni di settore a supporto del lavoro di ingegneria sul campo, ciascuna verificabile presso l'ente che la rilascia.",
    },
    training: {
      eyebrow: "Formazione e mentoring",
      title: "Insegnare ciò che costruisco in produzione.",
      description:
        "Oltre {students} studenti e professionisti formati in {trainingYears} anni su sviluppo web full-stack e AI generativa, con percorsi dedicati a backend e progettazione di database, infrastruttura cloud, Databricks e Forward Deployed Engineering.",
    },
    accessibility: {
      eyebrow: "Accessibilità",
      title: "Leggere il sito a modo proprio.",
      description:
        "Regolare dimensione del testo, contrasto, movimento e carattere. Le modifiche si applicano subito a ogni pagina e restano su questo dispositivo.",
    },
  },

  experienceExtras: {
    education: "Formazione accademica",
    degree: "Laurea in tecnologia (B.Tech) · Informatica",
    trainingEyebrow: "Formazione e mentoring",
    studentsTrained: "Studenti formati",
    viewTraining: "Vedi formazione e corsi",
  },

  contact: {
    eyebrow: "Contatti",
    title: "Costruiamo qualcosa di significativo.",
    description:
      "Un'opportunità che riguarda ingegneria full-stack, piattaforme cloud, AI generativa o sistemi di dati? Sarò felice di parlarne.",
    heading: "Una conversazione è un buon inizio.",
    intro:
      "Mi interessano i team remoti internazionali che danno valore alla qualità ingegneristica, alla responsabilità, alla collaborazione e all'apprendimento continuo.",
    downloadResume: "Scarica il CV",
    nameLabel: "Nome",
    namePlaceholder: "Il proprio nome",
    emailLabel: "Email di lavoro",
    emailPlaceholder: "nome@azienda.com",
    subjectLabel: "Oggetto",
    subjectPlaceholder: "Un'opportunità per costruire insieme",
    messageLabel: "Messaggio",
    messagePlaceholder: "Descrivere il team o il progetto…",
    errorName: "Inserire il proprio nome.",
    errorEmail: "Inserire un indirizzo email valido.",
    errorSubject: "Inserire un oggetto.",
    errorMessage: "Inserire il messaggio.",
    signIn: "Accedi con Google",
    signInPrompt: "per compilare nome ed email.",
    draftNote:
      "Apre una bozza nell'app di posta. Il messaggio viene inviato solo quando si invia l'email.",
    submit: "Apri la bozza email",
    submitting: "Apertura della bozza…",
    draftReady:
      "La bozza email è pronta. Inviarla dall'app di posta per completare il messaggio.",
    draftFailed:
      "Impossibile aprire l'app di posta. Scrivere direttamente a {email}.",
  },

  faq: {
    eyebrow: "Domande",
    title: "Domande frequenti",
    fdeDefinition:
      "Un Forward Deployed Engineer (FDE) è un ingegnere del software che lavora direttamente all'interno del team di un cliente per trasformare un prodotto o una piattaforma di AI in una soluzione funzionante per quel cliente.",
    certificationItem: "{name} ({issuer})",
    courseHours: "{title} ({hours} ore)",
    about: [
      {
        question: "Che cos'è un Forward Deployed Engineer?",
        answer:
          "{definition} Un FDE definisce il problema insieme agli utenti, sviluppa e integra il software e resta fino al rilascio in produzione, unendo competenze full-stack, cloud e di contatto con il cliente.",
      },
      {
        question: "Di cosa si occupa Rudresh Oza?",
        answer:
          "{name} è {role} a {location}. Sviluppa agenti di AI generativa con LangChain e LangGraph, applicazioni web full-stack con React, Node.js e FastAPI e piattaforme cloud su AWS e Azure, per clienti tra cui {clients}.",
      },
      {
        question: "Quanta esperienza ha Rudresh Oza?",
        answer:
          "{name} ha {years} anni di esperienza professionale nell'ingegneria del software dal {year}, presso HornBlower Encore Studio, RevDau Industries, Celebal Technologies e come freelance. Parallelamente, in {trainingYears} anni ha formato oltre {students} studenti e professionisti.",
      },
      {
        question: "Quali certificazioni possiede Rudresh Oza?",
        answer: "{name} possiede {count} certificazioni verificabili: {list}.",
      },
    ],
    contact: [
      {
        question: "Rudresh Oza è disponibile per lavorare da remoto?",
        answer:
          "Sì. {name} è aperto a opportunità remote internazionali e lavora da {location}, fuso orario {timezone}. Ha lavorato per clienti in undici paesi ed è disponibile anche in presenza a Jaipur.",
      },
      {
        question: "Per cosa si può contattare Rudresh Oza?",
        answer:
          "Ruoli di Forward Deployed Engineer con team internazionali, progetti di agenti GenAI e RAG, app web e mobile full-stack, piattaforme cloud AWS e Azure, data engineering con Databricks e formazione aziendale o universitaria.",
      },
      {
        question: "Come si contatta Rudresh Oza?",
        answer:
          "Scrivendo a {email}, usando il modulo di contatto di questa pagina (apre una bozza nell'app di posta) oppure inviando un messaggio su LinkedIn. Indicare ruolo o progetto, tempistiche e dimensione del team permette di rispondere in modo più preciso.",
      },
    ],
    training: [
      {
        question: "Quali formati di formazione offre Rudresh Oza?",
        answer:
          "Rudresh offre {count} formati: {list}. I corsi si svolgono online o in presenza e ciascuno nasce da lavori reali per clienti, non da demo.",
      },
      {
        question: "Quanto durano i corsi?",
        answer:
          "I {count} corsi principali durano da {min} a {max} ore: {list}.",
      },
      {
        question: "Come si prenota una formazione per un team o un campus?",
        answer:
          "Inviare una richiesta di formazione via email o usare la pagina dei contatti, indicando il pubblico, gli obiettivi e il formato preferito. Rudresh proporrà la struttura del corso e i moduli più adatti al gruppo.",
      },
    ],
  },

  roles: {
    contact: "Contattami",
    seeCaseStudies: "Vedi i case study",
    proofEyebrow: "Prove",
    workHeading: "Lavori che lo dimostrano",
    stackEyebrow: "Stack",
    stackHeading: "Con cosa sviluppo",
    whereEyebrow: "Dove",
    whereHeading:
      "Al lavoro con team negli Stati Uniti, nel Regno Unito, in Europa e in Cina",
    whereDescription:
      "Ho consegnato lavori per clienti in queste aree e lavoro da remoto da Jaipur, India, fuso orario IST (UTC+5:30).",
    credentialsEyebrow: "Credenziali",
    credentialsHeading: "Certificazioni verificate",
    verify: "Verifica la credenziale",
    alsoTeach: "Insegno anche questo: vedere il corso {course}.",
    faqEyebrow: "Domande su come assumere",
    faqTitle: "Assumere un {role}",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Assumere un Forward Deployed Engineer",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza lavora in questo modo da {location}: all'interno del team del cliente, dal primo confronto alla produzione, sviluppando agenti GenAI, prodotti full-stack e piattaforme cloud. I lavori per clienti hanno interessato Stati Uniti, Regno Unito, Europa e Cina.",
      leadQuestion: "Che cos'è un Forward Deployed Engineer?",
      leadAnswer:
        "{definition} Rudresh Oza definisce il problema insieme agli utenti, sviluppa e integra il software e resta fino al rilascio in produzione.",
    },
    genai: {
      label: "Sviluppatore GenAI",
      eyebrow: "Assumere uno sviluppatore GenAI",
      title: "Sviluppatore GenAI",
      occupation: "Sviluppatore di AI generativa",
      intro:
        "Rudresh Oza sviluppa agenti di AI generativa con LangChain e LangGraph: agenti collegati a strumenti, con memoria, stato con checkpoint, output strutturati ed esecuzione tracciata. Lavora da {location} con team negli Stati Uniti, nel Regno Unito, in Europa e in Cina.",
      leadQuestion: "Cosa sviluppa Rudresh Oza come sviluppatore GenAI?",
      leadAnswer:
        "Agenti collegati a strumenti con LangChain e LangGraph, con memoria, stato con checkpoint, output strutturati ed esecuzione tracciata. Esempi: {examples}.",
    },
    fullstack: {
      label: "Sviluppatore full-stack",
      eyebrow: "Assumere uno sviluppatore full-stack",
      title: "Sviluppatore full-stack",
      occupation: "Sviluppatore full-stack",
      intro:
        "Rudresh Oza è uno sviluppatore full-stack con {years} anni di esperienza: interfacce React e Next.js, servizi Node.js e FastAPI e piattaforme cloud Azure e AWS. Tra i lavori, transfer e split per {clients}+ clienti, dashboard analitiche e funzionalità di AI. Lavora da remoto da {location} con team negli Stati Uniti, nel Regno Unito, in Europa e in Cina.",
      leadQuestion: "Cosa sviluppa Rudresh Oza come sviluppatore full-stack?",
      leadAnswer:
        "Interfacce React e Next.js, servizi Node.js e FastAPI e piattaforme cloud Azure e AWS. Esempi: {examples}.",
    },
    regionQuestion:
      "Rudresh Oza lavora con team negli Stati Uniti, nel Regno Unito, in Europa e in Cina?",
    regionAnswer:
      "Sì. I lavori per clienti hanno interessato {countries}, e {availability}. Ha base a {location}, fuso orario {timezone}.",
    projectsQuestion:
      "Quali progetti mostrano il suo lavoro come {occupation}?",
    projectsAnswer:
      "{examples}. Ognuno ha un case study con l'architettura e il suo contributo.",
    hireQuestion: "Come si può assumere Rudresh Oza come {occupation}?",
    hireAnswer:
      "Scrivendo a {email}, usando la pagina dei contatti o inviando un messaggio su LinkedIn. Indicare ruolo o progetto, tempistiche e dimensione del team permette di rispondere in modo più preciso.",
  },

  testimonials: {
    heading: "Testimonianze",
    carousel: "Testimonianze",
    slide: "Testimonianza {n} di {total}",
    show: "Mostra la testimonianza {n} di {total}",
    previous: "Testimonianza precedente",
    next: "Testimonianza successiva",
    showing: "Testimonianza {n} di {total}",
    quotesNotice:
      "Le citazioni restano nella lingua originale in cui sono state scritte (inglese).",
  },

  share: {
    site: "Condividi il sito",
    app: "Condividi {app}",
    shareOn: "Condividi su",
    copied: "Link copiato. Incollarlo in una chat di {target}.",
    copyManually: "Copiare questo link: {url}",
  },

  a11y: {
    displayHeading: "Impostazioni di visualizzazione",
    savedNote: "Salvate solo in questo browser; non viene inviato nulla.",
    textSize: "Dimensione del testo",
    sizes: { default: "Predefinita", large: "Grande", larger: "Più grande" },
    settings: {
      reduceMotion: {
        label: "Riduci il movimento",
        description:
          "Ferma il globo che ruota, le linee tracciate con lo scorrimento, l'auto in movimento, i sollevamenti al passaggio del mouse e la transizione del tema.",
      },
      highContrast: {
        label: "Contrasto elevato",
        description:
          "Testo più scuro, bordi più marcati e superfici piene sia nel tema chiaro sia in quello scuro.",
      },
      readableFont: {
        label: "Carattere leggibile",
        description:
          "Passa ad Atkinson Hyperlegible, progettato per chi ha ridotte capacità visive, con spaziatura più ampia.",
      },
      underlineLinks: {
        label: "Sottolinea i link",
        description:
          "Sottolinea i link nel testo corrente, così non si affidano solo al colore.",
      },
    },
    deviceMotion:
      "Il dispositivo richiede già la riduzione del movimento, quindi resta attiva.",
    reset: "Ripristina i valori predefiniti",
    savedStatus: "Salvato su questo dispositivo.",
    resetStatus: "Impostazioni ripristinate ai valori predefiniti.",
    statementEyebrow: "Dichiarazione di accessibilità",
    statementHeading: "Ciò che il sito già offre.",
    features: [
      {
        title: "Navigazione da tastiera",
        detail:
          "Link, pulsanti e controlli sono raggiungibili con Tab e mostrano un contorno di focus visibile.",
      },
      {
        title: "Riquadro dei comandi",
        detail:
          "Premere ⌘K o Ctrl+K per cercare e passare a qualsiasi pagina, progetto, corso o certificazione.",
      },
      {
        title: "L'impostazione di movimento del dispositivo",
        detail:
          "Se il dispositivo richiede la riduzione del movimento, le animazioni si fermano senza dover cambiare nulla qui.",
      },
      {
        title: "Decorazioni discrete",
        detail:
          "Tratti decorativi, diagrammi e icone sono nascosti agli screen reader e i pulsanti con sola icona hanno un'etichetta.",
      },
      {
        title: "Temi chiaro e scuro",
        detail:
          "Il tema si cambia dall'intestazione o dal riquadro dei comandi; la scelta viene ricordata su questo dispositivo.",
      },
      {
        title: "Link per saltare",
        detail:
          "Al primo Tab si trova un link che salta l'intestazione e porta al contenuto principale.",
      },
      {
        title: "Lingue",
        detail:
          "Il sito è disponibile in {count} lingue, selezionabili dall'intestazione o dal piè di pagina. Ogni pagina dichiara la propria lingua, così gli screen reader la pronunciano correttamente, e i contenuti solo in inglese in una pagina tradotta sono indicati come inglesi.",
      },
    ],
    feedback: "Qualcosa è difficile da usare? {link} e verificherò.",
    feedbackLink: "Scrivere a {email}",
    feedbackSubject: "Feedback sull'accessibilità",
  },

  errors: {
    notFoundTitle: "Pagina non trovata",
    notFoundBody: "La pagina cercata non esiste o è stata spostata.",
    goHome: "Torna alla home",
    errorTitle: "Questa pagina non si è caricata",
    errorBody:
      "Qualcosa è andato storto da parte nostra. Si può provare ad aggiornare la pagina o tornare alla home.",
    tryAgain: "Riprova",
  },

  seo: {
    siteDescription:
      "Rudresh Oza è un Forward Deployed Engineer (FDE) a Jaipur, India: sviluppa app full-stack, piattaforme cloud Azure e AWS e sistemi di agenti di AI generativa.",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE), Cloud e GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer e sviluppatore GenAI",
        description:
          "Assumere Rudresh Oza, Forward Deployed Engineer a Jaipur, India: agenti GenAI, app full-stack e piattaforme cloud AWS e Azure per team remoti.",
      },
      "/about": {
        title: "Chi è Rudresh Oza — Ingegnere Full-Stack, Cloud e GenAI",
        description:
          "Conoscere Rudresh Oza, Forward Deployed Engineer con mentalità di prodotto a Jaipur, India: {years} anni tra app web, piattaforme cloud e prodotti basati su AI.",
      },
      "/projects": {
        title: "Progetti e case study — GenAI, Cloud, Web | Rudresh Oza",
        description:
          "Case study di Rudresh Oza: agenti AI per la musica, digital twin della supply chain, piattaforme di prenotazione, app mobile con ML on-device e siti Next.js.",
      },
      "/training": {
        title: "Formazione GenAI, Full Stack e Databricks | Rudresh Oza",
        description:
          "Formazione aziendale e corsi online di Rudresh Oza da Jaipur, India: GenAI, full stack, backend, cloud, Databricks e Forward Deployed Engineering.",
      },
      "/contact": {
        title: "Contatti e assunzione di Rudresh Oza — Sviluppatore remoto",
        description:
          "Contattare Rudresh Oza per assumere uno sviluppatore remoto GenAI, full-stack o cloud, prenotare formazione o parlare di ruoli da Forward Deployed Engineer.",
      },
      "/forward-deployed-engineer": {
        title: "Forward Deployed Engineer (FDE) da assumere | Rudresh Oza",
        description:
          "Assumere Rudresh Oza, Forward Deployed Engineer a Jaipur, India: agenti GenAI e piattaforme cloud per team negli Stati Uniti, Regno Unito, Europa e Cina.",
      },
      "/genai-developer": {
        title: "Sviluppatore GenAI: agenti LangGraph | Rudresh Oza",
        description:
          "Assumere Rudresh Oza, sviluppatore GenAI per agenti LangChain e LangGraph con RAG e tracciamento, al lavoro con team in USA, Regno Unito, Europa e Cina.",
      },
      "/full-stack-developer": {
        title: "Sviluppatore full-stack: React e Node | Rudresh Oza",
        description:
          "Assumere Rudresh Oza, sviluppatore full-stack per React, Next.js, Node.js, FastAPI, AWS e Azure, da remoto con team in USA, Regno Unito, Europa e Cina.",
      },
    },
  },
};
