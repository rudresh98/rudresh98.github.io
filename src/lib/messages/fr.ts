import type { Messages } from "./en";

export const fr: Messages = {
  site: {
    availability: "Ouvert aux opportunités internationales en télétravail",
    location: "Jaipur, Inde",
    countries: {
      US: "États-Unis",
      CA: "Canada",
      UK: "Royaume-Uni",
      DE: "Allemagne",
      CH: "Suisse",
      SE: "Suède",
      CN: "Chine",
      AU: "Australie",
      SG: "Singapour",
      NZ: "Nouvelle-Zélande",
      IN: "Inde",
    },
    regions: {
      "United States": "États-Unis",
      Canada: "Canada",
      "United Kingdom": "Royaume-Uni",
      Europe: "Europe",
      China: "Chine",
      "Asia-Pacific": "Asie-Pacifique",
      India: "Inde",
    },
  },

  nav: {
    "/": {
      label: "Accueil",
      summary: "Forward Deployed Engineer · Cloud & GenAI",
    },
    "/about": {
      label: "À propos",
      summary: "L'ingénieur derrière les projets",
    },
    "/expertise": {
      label: "Expertise",
      summary: "Des compétences sur toute la pile",
    },
    "/experience": {
      label: "Expérience",
      summary: "{years} ans de postes d'ingénierie",
    },
    "/projects": {
      label: "Projets",
      summary: "Études de cas et missions clients en production",
    },
    "/snugbox": {
      label: "Snugbox",
      summary: "Mon application Android de sauvegarde de liens",
    },
    "/split-money": {
      label: "Split Money",
      summary: "Mon application Android de partage des frais de voyage",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "Créateur de CV et modèles",
    },
    "/certifications": {
      label: "Certifications",
      summary: "Certifications vérifiables",
    },
    "/training": { label: "Formation", summary: "Les cours que je dispense" },
    "/contact": { label: "Contact", summary: "Engager la conversation" },
    "/accessibility": {
      label: "Accessibilité",
      summary: "Préférences de lecture et déclaration",
    },
    "/account": {
      label: "Compte",
      summary: "Votre profil et vos CV enregistrés",
    },
  },

  chrome: {
    skipToContent: "Aller au contenu principal",
    homeLabel: "Accueil de Rudresh Oza",
    letsTalk: "Discutons",
    search: "Rechercher",
    searchSite: "Rechercher sur le site",
    downloadResume: "Télécharger le CV",
    downloadResumePdf: "Télécharger le CV (PDF)",
    emailRudresh: "Écrire à Rudresh",
    backToTop: "Haut de page",
    hire: "Recruter :",
    hireByRole: "Recruter selon le profil",
    otherRoles: "Autres profils",
    also: "Aussi :",
    madeWith: "Fait avec",
    love: "amour",
    inIndia: "en Inde",
    footerTagline:
      "Concevoir des logiciels réfléchis, des systèmes intelligents et des produits numériques évolutifs.",
    mainNavigation: "Navigation principale",
    mobileNavigation: "Navigation mobile",
    menu: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    previewTitle: "Aperçu : {page}",
    youAreHere: "Vous êtes ici",
    switchToLight: "Passer en mode clair",
    switchToDark: "Passer en mode sombre",
    language: "Langue",
    languageMenu: "Choisir une langue",
    currentLanguage: "Langue actuelle : {language}",
    englishOnlyNotice:
      "Le contenu détaillé de cette page n'est disponible qu'en anglais.",
    opensInNewTab: "(s'ouvre dans un nouvel onglet)",
    translationNote:
      "Traduit avec l'aide de l'IA. La version anglaise fait foi.",
    googleTranslate: "Autres langues (Google Traduction)",
    googleTranslateNote:
      "Traduction automatique par Google. Elle peut être inexacte, et la page s’ouvre dans le service de traduction de Google.",
  },

  palette: {
    placeholder: "Rechercher pages, projets, cours, certifications…",
    empty: "Aucun résultat. Essayez « GenAI », « Databricks » ou « contact ».",
    groups: {
      MostLoving: "Produit le plus apprécié",
      Pages: "Pages",
      Projects: "Projets",
      Courses: "Cours",
      Certifications: "Certifications",
      Actions: "Actions",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "Recruter un {role}",
    toggleTheme: "Changer de thème",
    copyEmail: "Copier l'e-mail",
    copied: "{email} copié",
    emailIs: "E-mail : {email}",
    opensInNewTab: "s'ouvre dans un nouvel onglet",
    navigate: "naviguer",
    open: "ouvrir",
    close: "fermer",
    signIn: "Se connecter avec Google",
    signOut: "Se déconnecter",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted:
      "qui conçoit des agents GenAI, des applications et des plateformes cloud",
    description:
      "Je travaille au sein des équipes clientes, de la première conversation à la mise en production : aujourd'hui en freelance sur des solutions d'IA pour la supply chain, et auparavant sur transfer & split pour la plateforme de réservation d'Anchor, utilisée par {clients}+ clients",
    exploreWork: "Découvrir mes projets",
    highlights: "Points forts professionnels",
    portraitAlt: "Rudresh Oza",
    facts: [
      {
        label: "Années d'ingénierie professionnelle",
        context: "Depuis 2020",
      },
      {
        label: "Clients servis par transfer & split",
        context: "Full stack · Anchor",
      },
      {
        label: "Transactions de redemption en six mois",
        context: "Impact produit",
      },
      {
        label: "Transactions transfer & split plus rapides",
        context: "Performance",
      },
      {
        label: "Personnes formées au full-stack et à la GenAI",
        context: "Formation · 5 ans",
      },
    ],
  },

  work: {
    selectedHeading: "Projets sélectionnés",
    selectedDescription:
      "Trois projets sur {count}, chacun avec son architecture et le flux de requêtes qu'il exécute",
    viewAll: "Voir tous les projets ({count})",
    galleryHeading: "Projets et études de cas",
    galleryDescription: "{count} projets, avec des clients comme {clients}",
    caseStudies: "Études de cas",
    liveProducts: "Produits en ligne",
    categoriesLabel: "Catégories de projets",
    categories: {
      All: "Tous",
      "Full Stack": "Full Stack",
      Mobile: "Mobile",
      Web: "Web",
      Cloud: "Cloud",
      GenAI: "GenAI",
      "Data Engineering": "Data Engineering",
    },
    categoryCard: {
      GenAI: "IA générative",
      Cloud: "Cloud et ingénierie",
    },
    projectOne: "{count} projet",
    projectMany: "{count} projets",
    inCategory: "dans {category}",
    moreTech: "autres technologies",
    client: "Client",
    requestFlow: "{title} : flux de requêtes",
    exploreCaseStudy: "Voir l'étude de cas",
    exploreCaseStudyAria: "Voir l'étude de cas : {title}",
    caseStudy: "Étude de cas",
    live: "En ligne",
    liveAria: "{label} pour {title} (s'ouvre dans un nouvel onglet)",
    companyWebsites: "Sites d'entreprise",
    empty: "Aucun projet dans cette catégorie pour l'instant.",
    showAll: "Afficher tous les projets",
    illustrative: "Architecture illustrative",
    layersHeading: "Les couches sur lesquelles je travaille",
    layersHint: "Sélectionnez une couche pour voir ce que j'y fais",
    layersLabel: "Couches d'ingénierie",
    layersLine1: "Un seul système.",
    layersLine2: "Mille possibilités.",
    layersCaption: "Full stack · Cloud · IA · Data",
  },

  globe: {
    heading: "Des clients dans onze pays",
    description:
      "Dont neuf villes en Inde. Sélectionnez un lieu pour y orienter le globe.",
    countriesLabel: "Pays des clients",
    earthAlt: "Terre montrant les continents",
    canvasLabel: "Terre avec les pays clients repérés ; {country} sélectionné",
    pause: "Mettre la rotation du globe en pause",
    resume: "Reprendre la rotation du globe",
    credit: "Images de la Terre : NASA Earth Observatory",
  },

  collab: {
    description:
      "Je travaille depuis {location}, sur le fuseau {timezone}, avec des clients dans onze pays. Envoyez-moi un poste, un descriptif de projet ou une question.",
    contact: "Me contacter",
    downloadResume: "Télécharger le CV",
    linkedin: "Me retrouver sur LinkedIn",
  },

  about: {
    howIWork: "Ma façon de travailler",
    hireAs:
      "Recrutez-moi en tant que {fde}, {genai} ou {fullstack} pour des équipes aux États-Unis, au Royaume-Uni, en Europe et en Chine.",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "développeur GenAI",
      fullstack: "développeur full-stack",
    },
    paragraph1:
      "Je suis Rudresh, ingénieur logiciel avec {years} ans d'expérience dans la conception d'applications web, de logiciels d'entreprise, de plateformes cloud et de solutions fondées sur l'IA.",
    paragraph2:
      "Mon travail couvre tout le cycle d'ingénierie, de la conception des interfaces et des services backend au développement de workflows d'IA et à l'amélioration de la fiabilité en production.",
    paragraph3:
      "J'aime résoudre des problèmes complexes, concevoir des architectures maintenables et collaborer avec des équipes distribuées pour livrer des produits qui créent une vraie valeur métier.",
    moreAboutMe: "En savoir plus sur moi",
    principles: [
      {
        title: "Évolutif dès la conception",
        text: "Construire des systèmes maintenables qui évoluent avec les besoins métier.",
      },
      {
        title: "Une IA qui a un but",
        text: "Utiliser les modèles de langage et les workflows agentiques pour résoudre des problèmes concrets.",
      },
      {
        title: "Fiable en production",
        text: "Donner la priorité à l'observabilité, aux performances et à la fiabilité opérationnelle.",
      },
      {
        title: "Responsable au-delà du code",
        text: "Contribuer à l'architecture, à l'implémentation, au déploiement et à l'amélioration continue.",
      },
    ],
    eyebrow: "La personne derrière le code",
    title: "Une ingénierie orientée produit.",
    description:
      "Une architecture réfléchie, une IA concrète et une responsabilité de la première idée à la production.",
    figure: "Fig. 01 — Portrait",
    illustrated: "Illustré",
    portraitAlt: "Portrait illustré de Rudresh Oza",
    hubYears: "{years} ans",
    hubCaption: "Cloud & GenAI",
    philosophyEyebrow: "Philosophie d'ingénierie",
    philosophyHeading: "Simplicité. Échelle. Impact.",
    philosophy: [
      {
        title: "L'architecture avant la complexité",
        text: "Choisir le bon niveau d'abstraction et concevoir pour la maintenabilité.",
      },
      {
        title: "La performance, une fonctionnalité",
        text: "Créer des applications réactives avec des API, un accès aux données et un rendu efficaces.",
      },
      {
        title: "Des systèmes intelligents, des résultats concrets",
        text: "Intégrer l'IA lorsqu'elle résout un vrai problème métier.",
      },
      {
        title: "Responsable du début à la production",
        text: "Veiller à la qualité, aux tests, à l'observabilité, au déploiement et à l'itération.",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "Parcours",
      title: "Concevoir et faire évoluer des logiciels.",
      description:
        "{years} ans de responsabilité en ingénierie et plus de {students} personnes formées, des expériences web orientées client aux plateformes cloud et aux agents intelligents. {definition}",
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Certifié en cloud, data et IA.",
      description:
        "Des certifications reconnues qui appuient un travail d'ingénierie concret, chacune vérifiable auprès de son émetteur.",
    },
    training: {
      eyebrow: "Formation et mentorat",
      title: "Enseigner ce que je construis en production.",
      description:
        "Plus de {students} étudiants et professionnels formés en {trainingYears} ans au développement web full-stack et à l'IA générative, avec des parcours dédiés au backend et à la conception de bases de données, à l'infrastructure cloud, à Databricks et au Forward Deployed Engineering.",
    },
    accessibility: {
      eyebrow: "Accessibilité",
      title: "Lisez ce site à votre façon.",
      description:
        "Réglez la taille du texte, le contraste, les animations et la police. Les changements s'appliquent immédiatement sur toutes les pages et restent sur cet appareil.",
    },
  },

  a11y: {
    displayHeading: "Paramètres d'affichage",
    savedNote:
      "Enregistrés uniquement dans ce navigateur ; rien n'est envoyé ailleurs.",
    textSize: "Taille du texte",
    sizes: { default: "Par défaut", large: "Grande", larger: "Très grande" },
    settings: {
      reduceMotion: {
        label: "Réduire les animations",
        description:
          "Arrête le globe en rotation, les tracés qui se dessinent au défilement, la voiture en mouvement, les effets de survol et la transition de thème.",
      },
      highContrast: {
        label: "Contraste élevé",
        description:
          "Texte plus sombre, bordures plus marquées et surfaces unies, en thème clair comme en thème sombre.",
      },
      readableFont: {
        label: "Police lisible",
        description:
          "Passe à Atkinson Hyperlegible, conçue pour les personnes malvoyantes, avec un espacement plus aéré.",
      },
      underlineLinks: {
        label: "Souligner les liens",
        description:
          "Souligne les liens dans le texte courant pour qu'ils ne reposent pas sur la seule couleur.",
      },
    },
    deviceMotion:
      "Votre appareil demande déjà de réduire les animations ; l'option reste donc activée.",
    reset: "Rétablir les valeurs par défaut",
    savedStatus: "Enregistré sur cet appareil.",
    resetStatus: "Paramètres rétablis par défaut.",
    statementEyebrow: "Déclaration d'accessibilité",
    statementHeading: "Ce que le site fait déjà.",
    features: [
      {
        title: "Navigation au clavier",
        detail:
          "Les liens, boutons et commandes sont accessibles avec la touche Tab et affichent un contour de focus visible.",
      },
      {
        title: "Palette de commandes",
        detail:
          "Appuyez sur ⌘K ou Ctrl+K pour rechercher et accéder à n'importe quelle page, projet, cours ou certification.",
      },
      {
        title: "Votre réglage d'animation",
        detail:
          "Si votre appareil demande de réduire les animations, elles s'arrêtent sans que vous ayez à modifier quoi que ce soit ici.",
      },
      {
        title: "Une décoration discrète",
        detail:
          "Les tracés décoratifs, schémas et icônes sont masqués pour les lecteurs d'écran, et les boutons sans texte ont un libellé.",
      },
      {
        title: "Thèmes clair et sombre",
        detail:
          "Changez de thème depuis l'en-tête ou la palette de commandes ; votre choix est mémorisé sur cet appareil.",
      },
      {
        title: "Lien d'évitement",
        detail:
          "Le premier arrêt avec la touche Tab est un lien qui saute l'en-tête pour aller au contenu principal.",
      },
      {
        title: "Langues",
        detail:
          "Le site est disponible en {count} langues, au choix depuis l'en-tête ou le pied de page. Chaque page déclare sa langue pour que les lecteurs d'écran la prononcent correctement, et le contenu uniquement en anglais d'une page traduite est signalé comme tel.",
      },
    ],
    feedback: "Une difficulté d'utilisation ? {link} et je m'en occuperai.",
    feedbackLink: "Écrivez à {email}",
    feedbackSubject: "Retour sur l'accessibilité",
  },

  experienceExtras: {
    education: "Formation",
    degree: "Bachelor of Technology · Informatique",
    trainingEyebrow: "Formation et mentorat",
    studentsTrained: "Personnes formées",
    viewTraining: "Voir la formation et les cours",
  },

  contact: {
    eyebrow: "Prendre contact",
    title: "Construisons quelque chose d'utile.",
    description:
      "Vous avez un projet ou un poste en ingénierie full-stack, plateformes cloud, IA générative ou systèmes de données ? Je serai ravi d'en discuter.",
    heading: "Une conversation, c'est un bon début.",
    intro:
      "Je m'intéresse aux équipes internationales en télétravail qui valorisent la qualité d'ingénierie, la responsabilité, la collaboration et l'apprentissage continu.",
    downloadResume: "Télécharger le CV",
    nameLabel: "Nom",
    namePlaceholder: "Votre nom",
    emailLabel: "E-mail professionnel",
    emailPlaceholder: "vous@entreprise.com",
    subjectLabel: "Objet",
    subjectPlaceholder: "Une opportunité de construire ensemble",
    messageLabel: "Message",
    messagePlaceholder: "Parlez-moi de votre équipe ou de votre projet…",
    errorName: "Veuillez saisir votre nom.",
    errorEmail: "Veuillez saisir une adresse e-mail valide.",
    errorSubject: "Veuillez saisir un objet.",
    errorMessage: "Veuillez saisir votre message.",
    signIn: "Se connecter avec Google",
    signInPrompt: "pour renseigner votre nom et votre e-mail.",
    draftNote:
      "Ouvre un brouillon dans votre application de messagerie. Votre message n'est envoyé que lorsque vous envoyez l'e-mail.",
    submit: "Ouvrir un brouillon d'e-mail",
    submitting: "Ouverture du brouillon…",
    draftReady:
      "Votre brouillon d'e-mail est prêt. Envoyez-le depuis votre application de messagerie pour finaliser votre message.",
    draftFailed:
      "Impossible d'ouvrir votre application de messagerie. Veuillez écrire directement à {email}.",
  },

  faq: {
    eyebrow: "Questions",
    title: "Questions fréquentes",
    fdeDefinition:
      "Un Forward Deployed Engineer (FDE) est un ingénieur logiciel qui travaille directement au sein de l'équipe d'un client pour transformer un produit ou une plateforme d'IA en solution opérationnelle pour ce client.",
    certificationItem: "{name} ({issuer})",
    courseHours: "{title} ({hours} heures)",
    about: [
      {
        question: "Qu'est-ce qu'un Forward Deployed Engineer ?",
        answer:
          "{definition} Un FDE cadre le problème avec les utilisateurs, développe et intègre le logiciel, puis reste jusqu'au déploiement en production, en combinant compétences full-stack, cloud et relation client.",
      },
      {
        question: "Que fait Rudresh Oza ?",
        answer:
          "{name} est {role} à {location}, et conçoit des agents d'IA générative avec LangChain et LangGraph, des applications web full-stack avec React, Node.js et FastAPI, ainsi que des plateformes cloud sur AWS et Azure, pour des clients comme {clients}.",
      },
      {
        question: "Quelle est l'expérience de Rudresh Oza ?",
        answer:
          "{name} compte {years} ans d'ingénierie logicielle professionnelle depuis {year}, chez HornBlower Encore Studio, RevDau Industries, Celebal Technologies et en freelance. En parallèle, {trainingYears} ans de formation auprès de plus de {students} étudiants et professionnels.",
      },
      {
        question: "Quelles certifications détient Rudresh Oza ?",
        answer: "{name} détient {count} certifications vérifiables : {list}.",
      },
    ],
    contact: [
      {
        question: "Rudresh Oza est-il disponible en télétravail ?",
        answer:
          "Oui. {name} est ouvert aux opportunités internationales en télétravail et travaille depuis {location}, sur le fuseau {timezone}. Des missions ont été menées pour des clients dans onze pays, et une présence sur site à Jaipur est également possible.",
      },
      {
        question: "Pour quels sujets contacter Rudresh Oza ?",
        answer:
          "Postes de Forward Deployed Engineer avec des équipes internationales, projets d'agents GenAI et de RAG, applications web et mobiles full-stack, plateformes cloud AWS et Azure, data engineering sur Databricks, et formations en entreprise ou sur campus.",
      },
      {
        question: "Comment contacter Rudresh Oza ?",
        answer:
          "Écrivez à {email}, utilisez le formulaire de contact de cette page (il ouvre un brouillon dans votre application de messagerie) ou envoyez un message sur LinkedIn. Préciser le poste ou le projet, le calendrier et la taille de l'équipe permet de répondre de façon concrète.",
      },
    ],
    training: [
      {
        question: "Quels formats de formation Rudresh Oza propose-t-il ?",
        answer:
          "Rudresh propose {count} formats : {list}. Les cours se déroulent en ligne ou sur site, et chacun s'appuie sur des projets clients en production plutôt que sur des démonstrations.",
      },
      {
        question: "Quelle est la durée des cours ?",
        answer:
          "Les {count} cours principaux durent de {min} à {max} heures : {list}.",
      },
      {
        question:
          "Comment réserver une formation pour une équipe ou un campus ?",
        answer:
          "Envoyez une demande de formation par e-mail ou utilisez la page de contact en indiquant votre public, vos objectifs et le format souhaité. Rudresh proposera la structure de cours et les modules adaptés à votre groupe.",
      },
    ],
  },

  roles: {
    contact: "Me contacter",
    seeCaseStudies: "Voir les études de cas",
    proofEyebrow: "Preuves",
    workHeading: "Des réalisations à l'appui",
    stackEyebrow: "Stack",
    stackHeading: "Mes outils",
    whereEyebrow: "Où",
    whereHeading:
      "Collaboration avec des équipes aux États-Unis, au Royaume-Uni, en Europe et en Chine",
    whereDescription:
      "Des missions ont été menées dans ces régions, et je travaille à distance depuis Jaipur, en Inde, sur IST (UTC+5:30).",
    credentialsEyebrow: "Certifications",
    credentialsHeading: "Certifications vérifiées",
    verify: "Vérifier la certification",
    alsoTeach: "J'enseigne aussi ce sujet : voir le cours {course}.",
    faqEyebrow: "Questions de recrutement",
    faqTitle: "Recruter un {role}",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Recruter un Forward Deployed Engineer",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza travaille ainsi depuis {location} : au sein de l'équipe du client, de la première conversation à la production, en concevant des agents GenAI, des produits full-stack et des plateformes cloud. Des missions ont été menées aux États-Unis, au Royaume-Uni, en Europe et en Chine.",
      leadQuestion: "Qu'est-ce qu'un Forward Deployed Engineer ?",
      leadAnswer:
        "{definition} Rudresh Oza cadre le problème avec les utilisateurs, développe et intègre le logiciel, puis reste jusqu'au déploiement en production.",
    },
    genai: {
      label: "Développeur GenAI",
      eyebrow: "Recruter un développeur GenAI",
      title: "Développeur GenAI",
      occupation: "Développeur d'IA générative",
      intro:
        "Rudresh Oza conçoit des agents d'IA générative avec LangChain et LangGraph : des agents connectés à des outils, avec mémoire, état persistant par points de contrôle, sorties structurées et exécution tracée. Rudresh travaille depuis {location} avec des équipes aux États-Unis, au Royaume-Uni, en Europe et en Chine.",
      leadQuestion: "Que construit Rudresh Oza en tant que développeur GenAI ?",
      leadAnswer:
        "Des agents connectés à des outils avec LangChain et LangGraph, dotés de mémoire, d'un état persistant par points de contrôle, de sorties structurées et d'une exécution tracée. Exemples : {examples}.",
    },
    fullstack: {
      label: "Développeur full-stack",
      eyebrow: "Recruter un développeur full-stack",
      title: "Développeur full-stack",
      occupation: "Développeur full-stack",
      intro:
        "Rudresh Oza est développeur full-stack avec {years} ans d'expérience : interfaces React et Next.js, services Node.js et FastAPI, plateformes cloud Azure et AWS. Son travail comprend transfer & split pour {clients}+ clients, des tableaux de bord analytiques et des fonctionnalités d'IA. Rudresh travaille à distance depuis {location} avec des équipes aux États-Unis, au Royaume-Uni, en Europe et en Chine.",
      leadQuestion:
        "Que construit Rudresh Oza en tant que développeur full-stack ?",
      leadAnswer:
        "Des interfaces React et Next.js, des services Node.js et FastAPI, et des plateformes cloud Azure et AWS. Exemples : {examples}.",
    },
    regionQuestion:
      "Rudresh Oza travaille-t-il avec des équipes aux États-Unis, au Royaume-Uni, en Europe et en Chine ?",
    regionAnswer:
      "Oui. Des missions ont été menées dans les pays suivants : {countries}, et {availability}. Rudresh est basé à {location}, sur le fuseau {timezone}.",
    projectsQuestion:
      "Quels projets illustrent le travail de Rudresh en tant que {occupation} ?",
    projectsAnswer:
      "{examples}. Chacun dispose d'une étude de cas présentant l'architecture et la contribution de Rudresh.",
    hireQuestion: "Comment recruter Rudresh Oza en tant que {occupation} ?",
    hireAnswer:
      "Écrivez à {email}, utilisez la page de contact ou envoyez un message sur LinkedIn. Préciser le poste ou le projet, le calendrier et la taille de l'équipe permet de répondre de façon concrète.",
  },

  testimonials: {
    heading: "Témoignages",
    carousel: "Témoignages",
    slide: "Témoignage {n} sur {total}",
    show: "Afficher le témoignage {n} sur {total}",
    previous: "Témoignage précédent",
    next: "Témoignage suivant",
    showing: "Témoignage {n} sur {total} affiché",
    quotesNotice:
      "Les citations restent dans leur langue d'origine, l'anglais, et ne sont ni traduites ni reformulées.",
  },

  share: {
    site: "Partager ce site",
    app: "Partager {app}",
    shareOn: "Partager sur",
    copied: "Lien copié. Collez-le dans une conversation {target}.",
    copyManually: "Copiez ce lien : {url}",
  },

  errors: {
    notFoundTitle: "Page introuvable",
    notFoundBody: "La page que vous cherchez n'existe pas ou a été déplacée.",
    goHome: "Retour à l'accueil",
    errorTitle: "Cette page ne s'est pas chargée",
    errorBody:
      "Un problème est survenu de notre côté. Vous pouvez actualiser la page ou revenir à l'accueil.",
    tryAgain: "Réessayer",
  },

  seo: {
    siteDescription:
      "Rudresh Oza est Forward Deployed Engineer (FDE) à Jaipur, en Inde : applications full-stack, plateformes cloud Azure et AWS, et systèmes d'agents d'IA générative.",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE), Cloud & GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer & développeur GenAI",
        description:
          "Recrutez Rudresh Oza, Forward Deployed Engineer à Jaipur (Inde) : agents GenAI, applications full-stack et plateformes cloud AWS et Azure en télétravail.",
      },
      "/about": {
        title: "À propos de Rudresh Oza — Ingénieur full-stack, cloud, GenAI",
        description:
          "Rudresh Oza, Forward Deployed Engineer orienté produit à Jaipur (Inde) : {years} ans d'expérience en applications web, plateformes cloud et IA.",
      },
      "/projects": {
        title: "Projets et études de cas — GenAI, cloud, web | Rudresh Oza",
        description:
          "Études de cas de Rudresh Oza : agents d'IA pour la musique, jumeau numérique supply chain, plateformes de réservation, apps mobiles, sites Next.js.",
      },
      "/training": {
        title: "Formation GenAI, full-stack et Databricks | Rudresh Oza",
        description:
          "Formations en entreprise et cours en ligne de Rudresh Oza à Jaipur (Inde) : GenAI, full-stack, backend, cloud, Databricks et Forward Deployed Engineering.",
      },
      "/contact": {
        title: "Contacter et recruter Rudresh Oza — Développeur à distance",
        description:
          "Contactez Rudresh Oza pour recruter un développeur GenAI, full-stack ou cloud à distance, réserver une formation ou parler d'un poste de FDE.",
      },
      "/forward-deployed-engineer": {
        title: "Forward Deployed Engineer (FDE) à recruter | Rudresh Oza",
        description:
          "Recrutez Rudresh Oza, Forward Deployed Engineer à Jaipur (Inde) : agents GenAI et cloud pour des équipes aux États-Unis, au Royaume-Uni, en Europe et en Chine.",
      },
      "/genai-developer": {
        title: "Développeur GenAI à recruter : LangGraph | Rudresh Oza",
        description:
          "Recrutez Rudresh Oza, développeur GenAI : agents LangChain et LangGraph avec RAG, pour des équipes aux États-Unis, au Royaume-Uni, en Europe et en Chine.",
      },
      "/full-stack-developer": {
        title: "Développeur full-stack à recruter : React | Rudresh Oza",
        description:
          "Recrutez Rudresh Oza, développeur full-stack (React, Next.js, Node.js, FastAPI, AWS, Azure) à distance pour les États-Unis, le Royaume-Uni, l'Europe, la Chine.",
      },
    },
  },
};
