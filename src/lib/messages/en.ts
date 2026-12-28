// English is the source of truth for every translated string. Other languages must provide the same keys
// (the Messages type and src/test/i18n.test.ts enforce it) and keep every {placeholder} unchanged.
// Browser-safe and asset-free. Figures (years, clients, students) are never typed into copy: they arrive as
// placeholders from portfolio.ts, so a translation can reorder them but never change them.

export const en = {
  // Shared page, site, and role facts used inside sentences.
  site: {
    availability: "Open to international remote opportunities",
    location: "Jaipur, India",
    // The role title stays in English everywhere: it is the term recruiters search for.
    countries: {
      US: "United States",
      CA: "Canada",
      UK: "United Kingdom",
      DE: "Germany",
      CH: "Switzerland",
      SE: "Sweden",
      CN: "China",
      AU: "Australia",
      SG: "Singapore",
      NZ: "New Zealand",
      IN: "India",
    },
    regions: {
      "United States": "United States",
      Canada: "Canada",
      "United Kingdom": "United Kingdom",
      Europe: "Europe",
      China: "China",
      "Asia-Pacific": "Asia-Pacific",
      India: "India",
    },
  },

  nav: {
    "/": {
      label: "Home",
      summary: "Forward Deployed Engineer · Cloud & GenAI",
    },
    "/about": { label: "About", summary: "The engineer behind the work" },
    "/expertise": { label: "Expertise", summary: "Skills across the stack" },
    "/experience": {
      label: "Experience",
      summary: "{years} years of engineering roles",
    },
    "/projects": {
      label: "Projects",
      summary: "Case studies & live client work",
    },
    "/snugbox": { label: "Snugbox", summary: "My Android link-saving app" },
    "/split-money": {
      label: "Split Money",
      summary: "My Android trip-splitting app",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "Resume builder & templates",
    },
    "/certifications": {
      label: "Certifications",
      summary: "Verified credentials",
    },
    "/training": { label: "Training", summary: "Courses I teach" },
    "/contact": { label: "Contact", summary: "Start a conversation" },
    "/accessibility": {
      label: "Accessibility",
      summary: "Reading preferences and statement",
    },
    "/account": {
      label: "Account",
      summary: "Your profile and saved resumes",
    },
  },

  chrome: {
    skipToContent: "Skip to main content",
    homeLabel: "Rudresh Oza home",
    letsTalk: "Let's Talk",
    search: "Search",
    searchSite: "Search the site",
    downloadResume: "Download resume",
    downloadResumePdf: "Download resume (PDF)",
    emailRudresh: "Email Rudresh",
    backToTop: "Back to top",
    hire: "Hire:",
    hireByRole: "Hire by role",
    otherRoles: "Other roles",
    also: "Also:",
    madeWith: "Made with",
    love: "love",
    inIndia: "in India",
    footerTagline:
      "Building thoughtful software, intelligent systems, and scalable digital products.",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    previewTitle: "{page} preview",
    youAreHere: "You are here",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    language: "Language",
    languageMenu: "Choose a language",
    currentLanguage: "Current language: {language}",
    // Shown on pages whose long-form content (case studies, syllabi, skills) is published in English only.
    englishOnlyNotice:
      "The detailed content on this page is available in English only.",
    opensInNewTab: "(opens in a new tab)",
    // Shown in the footer on translated pages: honest about how the translation was made.
    translationNote:
      "Translated with AI assistance. The English version is the original.",
    // Optional machine translation into more languages through Google Translate (opens in the same tab).
    googleTranslate: "More languages (Google Translate)",
    googleTranslateNote:
      "Machine translation by Google. It may be inaccurate, and the page opens on Google's translation service.",
  },

  palette: {
    placeholder: "Search pages, projects, courses, certifications…",
    empty: "No matches. Try “GenAI”, “Databricks”, or “contact”.",
    groups: {
      MostLoving: "Most Loving Product",
      Pages: "Pages",
      Projects: "Projects",
      Courses: "Courses",
      Certifications: "Certifications",
      Actions: "Actions",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "Hire a {role}",
    toggleTheme: "Toggle theme",
    copyEmail: "Copy email",
    copied: "Copied {email}",
    emailIs: "Email: {email}",
    opensInNewTab: "opens in a new tab",
    navigate: "navigate",
    open: "open",
    close: "close",
    signIn: "Sign in with Google",
    signOut: "Sign out",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "building GenAI agents, apps and cloud platforms",
    description:
      "I work inside client teams, from the first conversation to production: freelance AI supply chain solutions today, and before that transfer and split for Anchor’s booking platform, used by {clients}+ clients",
    exploreWork: "Explore my work",
    highlights: "Professional highlights",
    portraitAlt: "Rudresh Oza",
    // Same order as heroCredentials in portfolio.ts; the numbers come from that data.
    facts: [
      { label: "Years of professional engineering", context: "Since 2020" },
      {
        label: "Clients served by transfer & split",
        context: "Full stack · Anchor",
      },
      {
        label: "Redemption transactions in six months",
        context: "Product impact",
      },
      { label: "Faster transfer & split transactions", context: "Performance" },
      {
        label: "Students trained in full-stack & GenAI",
        context: "Training · 5 years",
      },
    ],
  },

  work: {
    selectedHeading: "Selected work",
    selectedDescription:
      "Three of {count} projects, each with its architecture and the request flow it runs",
    viewAll: "View all projects ({count})",
    galleryHeading: "Projects & Case Studies",
    galleryDescription: "{count} projects, with clients including {clients}",
    caseStudies: "Case studies",
    liveProducts: "Live products",
    categoriesLabel: "Project categories",
    categories: {
      All: "All",
      "Full Stack": "Full Stack",
      Mobile: "Mobile",
      Web: "Web",
      Cloud: "Cloud",
      GenAI: "GenAI",
      "Data Engineering": "Data Engineering",
    },
    // Longer category names shown on a project card.
    categoryCard: {
      GenAI: "Generative AI",
      Cloud: "Cloud & Engineering",
    },
    projectOne: "{count} project",
    projectMany: "{count} projects",
    inCategory: "in {category}",
    moreTech: "more technologies",
    client: "Client",
    requestFlow: "{title}: request flow",
    exploreCaseStudy: "Explore case study",
    exploreCaseStudyAria: "Explore case study: {title}",
    caseStudy: "Case study",
    live: "Live",
    liveAria: "{label} for {title} (opens in a new tab)",
    companyWebsites: "Company websites",
    empty: "No projects in this category yet.",
    showAll: "Show all projects",
    illustrative: "Illustrative architecture",
    layersHeading: "The layers I build across",
    layersHint: "Select a layer to see what I do there",
    layersLabel: "Engineering layers",
    layersLine1: "One system.",
    layersLine2: "Many possibilities.",
    layersCaption: "Full stack · Cloud · AI · Data",
  },

  globe: {
    heading: "Clients in eleven countries",
    description:
      "Including nine cities in India. Select a place to turn the globe to it.",
    earthAlt: "Earth showing the continents",
    countriesLabel: "Client countries",
    canvasLabel: "Earth with client country markers; {country} selected",
    pause: "Pause globe rotation",
    resume: "Resume globe rotation",
    credit: "Earth imagery: NASA Earth Observatory",
  },

  collab: {
    description:
      "Based in {location}, on {timezone}, with clients in eleven countries. Send a role, a project brief, or a question.",
    contact: "Contact me",
    downloadResume: "Download resume",
    linkedin: "Connect on LinkedIn",
  },

  about: {
    // AboutContent (Home and About)
    howIWork: "How I work",
    hireAs:
      "Hire me as a {fde}, a {genai}, or a {fullstack} for teams in the US, UK, Europe, and China.",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "GenAI developer",
      fullstack: "full-stack developer",
    },
    paragraph1:
      "I'm Rudresh, a software engineer with {years} years of experience building web applications, enterprise software, cloud-based platforms, and AI-powered solutions.",
    paragraph2:
      "My work spans the full engineering lifecycle—from designing interfaces and backend services to developing AI workflows and improving production reliability.",
    paragraph3:
      "I enjoy solving complex problems, creating maintainable architectures, and collaborating with distributed teams to deliver products that create real business value.",
    moreAboutMe: "More about me",
    principles: [
      {
        title: "Scalable by Design",
        text: "Build maintainable systems that evolve with business requirements.",
      },
      {
        title: "AI with Purpose",
        text: "Use language models and agentic workflows to solve practical problems.",
      },
      {
        title: "Reliable in Production",
        text: "Prioritize observability, performance, and operational reliability.",
      },
      {
        title: "Ownership Beyond Code",
        text: "Contribute across architecture, implementation, deployment, and improvement.",
      },
    ],
    // About page
    eyebrow: "The person behind the code",
    title: "Engineering with a Product Mindset.",
    description:
      "Thoughtful architecture, practical AI, and ownership from the first idea to production.",
    figure: "Fig. 01 — Portrait",
    illustrated: "Illustrated",
    portraitAlt: "Illustrated portrait of Rudresh Oza",
    hubYears: "{years} years",
    hubCaption: "Cloud & GenAI",
    philosophyEyebrow: "Engineering philosophy",
    philosophyHeading: "Simplicity. Scale. Impact.",
    philosophy: [
      {
        title: "Architecture Before Complexity",
        text: "Choose the right level of abstraction and design for maintainability.",
      },
      {
        title: "Performance as a Feature",
        text: "Build responsive applications with efficient APIs, data access, and rendering.",
      },
      {
        title: "Intelligent Systems, Practical Outcomes",
        text: "Integrate AI when it solves a meaningful business problem.",
      },
      {
        title: "Ownership from Start to Production",
        text: "Care about quality, testing, observability, deployment, and iteration.",
      },
    ],
  },

  // Eyebrow, title, and description for pages whose body is mostly data.
  intros: {
    experience: {
      eyebrow: "Career",
      title: "Experience Building and Evolving Software.",
      description:
        "{years} years of engineering ownership and {students}+ students trained—from customer-facing web experiences to cloud platforms and intelligent agents. {definition}",
    },
    certifications: {
      eyebrow: "Credentials",
      title: "Certified Across Cloud, Data, and AI.",
      description:
        "Industry certifications that back hands-on engineering work—each one verifiable with its issuer.",
    },
    training: {
      eyebrow: "Training & Mentoring",
      title: "Teaching What I Build in Production.",
      description:
        "{students}+ students and professionals trained over {trainingYears} years in full-stack web development and Generative AI, with dedicated tracks in backend and database design, cloud infrastructure, Databricks, and Forward Deployed Engineering.",
    },
    accessibility: {
      eyebrow: "Accessibility",
      title: "Read this site your way.",
      description:
        "Adjust text size, contrast, motion, and type. Changes apply instantly on every page and stay on this device.",
    },
  },

  a11y: {
    displayHeading: "Display settings",
    savedNote: "Saved in this browser only; nothing is sent anywhere.",
    textSize: "Text size",
    sizes: { default: "Default", large: "Large", larger: "Larger" },
    settings: {
      reduceMotion: {
        label: "Reduce motion",
        description:
          "Stops the spinning globe, scroll-drawn lines, the driving car, hover lifts, and theme reveal.",
      },
      highContrast: {
        label: "High contrast",
        description:
          "Darker text, stronger borders, and solid surfaces in both light and dark themes.",
      },
      readableFont: {
        label: "Readable font",
        description:
          "Switches to Atkinson Hyperlegible, designed for low-vision readers, with roomier spacing.",
      },
      underlineLinks: {
        label: "Underline links",
        description:
          "Underlines links in running text so they don't rely on color alone.",
      },
    },
    deviceMotion:
      "Your device already asks for reduced motion, so it stays on.",
    reset: "Reset to defaults",
    savedStatus: "Saved on this device.",
    resetStatus: "Settings reset to defaults.",
    statementEyebrow: "Accessibility statement",
    statementHeading: "What the site already does.",
    features: [
      {
        title: "Keyboard navigation",
        detail:
          "Links, buttons, and controls are reachable with Tab and show a visible focus outline.",
      },
      {
        title: "Command palette",
        detail:
          "Press ⌘K or Ctrl+K to search and jump to any page, project, course, or certification.",
      },
      {
        title: "Your motion setting",
        detail:
          "If your device asks for reduced motion, animations stop without you changing anything here.",
      },
      {
        title: "Quiet decoration",
        detail:
          "Decorative strokes, diagrams, and icons are hidden from screen readers, and icon-only buttons have labels.",
      },
      {
        title: "Light and dark themes",
        detail:
          "Switch themes from the header or the command palette; your choice is remembered on this device.",
      },
      {
        title: "Skip link",
        detail:
          "The first stop when you press Tab is a link that jumps past the header to the main content.",
      },
      {
        title: "Languages",
        detail:
          "The site is available in {count} languages, switchable from the header or the footer. Each page declares its language so screen readers pronounce it correctly, and English-only content on a translated page is marked as English.",
      },
    ],
    feedback: "Found something hard to use? {link} and I'll look into it.",
    feedbackLink: "Email {email}",
    feedbackSubject: "Accessibility feedback",
  },

  experienceExtras: {
    education: "Education",
    degree: "Bachelor of Technology · Computer Science",
    trainingEyebrow: "Training & Mentoring",
    studentsTrained: "Students trained",
    viewTraining: "View training & courses",
  },

  contact: {
    eyebrow: "Get in touch",
    title: "Let's Build Something Meaningful.",
    description:
      "Have an opportunity involving full-stack engineering, cloud platforms, Generative AI, or data systems? I'd be happy to connect.",
    heading: "A conversation is a good start.",
    intro:
      "I'm interested in international remote teams that value engineering quality, ownership, collaboration, and continuous learning.",
    downloadResume: "Download Resume",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Work email",
    emailPlaceholder: "you@company.com",
    subjectLabel: "Subject",
    subjectPlaceholder: "An opportunity to build together",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about your team or project…",
    errorName: "Please enter your name.",
    errorEmail: "Please enter a valid email address.",
    errorSubject: "Please enter a subject.",
    errorMessage: "Please enter your message.",
    signIn: "Sign in with Google",
    signInPrompt: "to fill in your name and email.",
    draftNote:
      "Opens a draft in your email app. Your message is sent only when you send the email.",
    submit: "Open Email Draft",
    submitting: "Opening draft…",
    draftReady:
      "Your email draft is ready. Send it from your email app to complete your message.",
    draftFailed:
      "Could not open your email app. Please email {email} directly.",
  },

  faq: {
    eyebrow: "Questions",
    title: "Frequently asked questions",
    fdeDefinition:
      "A Forward Deployed Engineer (FDE) is a software engineer who works directly inside a client's team to turn a product or AI platform into a working solution for that client.",
    // Items are joined with the locale's list format ("A, B and C"); {pair} items look like "Title (Issuer)".
    certificationItem: "{name} ({issuer})",
    courseHours: "{title} ({hours} hours)",
    about: [
      {
        question: "What is a Forward Deployed Engineer?",
        answer:
          "{definition} An FDE scopes the problem with users, builds and integrates the software, and stays through production rollout, combining full-stack, cloud, and customer-facing skills.",
      },
      {
        question: "What does Rudresh Oza do?",
        answer:
          "{name} is a {role} in {location}. He builds Generative AI agents with LangChain and LangGraph, full-stack web apps with React, Node.js, and FastAPI, and cloud platforms on AWS and Azure, for clients including {clients}.",
      },
      {
        question: "How much experience does Rudresh Oza have?",
        answer:
          "{name} has {years} years of professional software engineering since {year}, at HornBlower Encore Studio, RevDau Industries, Celebal Technologies, and as a freelancer. Alongside that, he has spent {trainingYears} years training {students}+ students and professionals.",
      },
      {
        question: "Which certifications does Rudresh Oza hold?",
        answer: "{name} holds {count} verifiable certifications: {list}.",
      },
    ],
    contact: [
      {
        question: "Is Rudresh Oza available for remote work?",
        answer:
          "Yes. {name} is open to international remote opportunities and works from {location} on {timezone}. He has delivered for clients in eleven countries and is also available on-site in Jaipur.",
      },
      {
        question: "What can I contact Rudresh Oza about?",
        answer:
          "Forward Deployed Engineer roles with international teams, GenAI agent and RAG projects, full-stack web and mobile apps, AWS and Azure cloud platforms, Databricks data engineering, and corporate or campus training.",
      },
      {
        question: "How do I contact Rudresh Oza?",
        answer:
          "Email {email}, use the contact form on this page (it opens a draft in your email app), or message him on LinkedIn. Including the role or project, timeline, and team size helps him reply with specifics.",
      },
    ],
    training: [
      {
        question: "What training formats does Rudresh Oza offer?",
        answer:
          "Rudresh offers {count} formats: {list}. Courses run online or on-site, and each one is built from production client work rather than demos.",
      },
      {
        question: "How long are the courses?",
        answer:
          "The {count} core courses run from {min} to {max} hours: {list}.",
      },
      {
        question: "How do I book training for a team or campus?",
        answer:
          "Email a training enquiry or use the contact page with your audience, goals, and preferred format. Rudresh will suggest the right course structure and modules for your group.",
      },
    ],
  },

  roles: {
    contact: "Contact me",
    seeCaseStudies: "See the case studies",
    proofEyebrow: "Proof",
    workHeading: "Work that shows it",
    stackEyebrow: "Stack",
    stackHeading: "What I build with",
    whereEyebrow: "Where",
    whereHeading: "Working with teams in the US, UK, Europe and China",
    whereDescription:
      "Client work has been delivered across these regions, and I work remotely from Jaipur, India on IST (UTC+5:30).",
    credentialsEyebrow: "Credentials",
    credentialsHeading: "Verified certifications",
    verify: "Verify credential",
    alsoTeach: "I also teach this: see the {course} course.",
    faqEyebrow: "Hiring questions",
    faqTitle: "Hiring a {role}",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Hire a Forward Deployed Engineer",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza works this way from {location}: inside the client's team, from the first conversation to production, building GenAI agents, full-stack products, and cloud platforms. Client work has spanned the United States, the United Kingdom, Europe, and China.",
      leadQuestion: "What is a Forward Deployed Engineer?",
      leadAnswer:
        "{definition} Rudresh Oza scopes the problem with users, builds and integrates the software, and stays through production rollout.",
    },
    genai: {
      label: "GenAI Developer",
      eyebrow: "Hire a GenAI developer",
      title: "GenAI Developer",
      occupation: "Generative AI Developer",
      intro:
        "Rudresh Oza builds Generative AI agents with LangChain and LangGraph: tool-connected agents with memory, checkpointed state, structured outputs, and traced execution. He works from {location} with teams in the United States, the United Kingdom, Europe, and China.",
      leadQuestion: "What does Rudresh Oza build as a GenAI developer?",
      leadAnswer:
        "Tool-connected agents with LangChain and LangGraph, with memory, checkpointed state, structured outputs, and traced execution. Examples: {examples}.",
    },
    fullstack: {
      label: "Full-Stack Developer",
      eyebrow: "Hire a full-stack developer",
      title: "Full-Stack Developer",
      occupation: "Full-Stack Developer",
      intro:
        "Rudresh Oza is a full-stack developer with {years} years of experience: React and Next.js interfaces, Node.js and FastAPI services, and Azure and AWS cloud platforms. The work includes transfer and split for {clients}+ clients, analytical dashboards, and AI features. He works remotely from {location} with teams in the United States, the United Kingdom, Europe, and China.",
      leadQuestion: "What does Rudresh Oza build as a full-stack developer?",
      leadAnswer:
        "React and Next.js interfaces, Node.js and FastAPI services, and Azure and AWS cloud platforms. Examples: {examples}.",
    },
    regionQuestion:
      "Does Rudresh Oza work with teams in the US, UK, Europe, and China?",
    regionAnswer:
      "Yes. Client work has spanned {countries}, and {availability}. He is based in {location} on {timezone}.",
    projectsQuestion: "Which projects show his {occupation} work?",
    projectsAnswer:
      "{examples}. Each has a case study with the architecture and what he contributed.",
    hireQuestion: "How can I hire Rudresh Oza as a {occupation}?",
    hireAnswer:
      "Email {email}, use the contact page, or message him on LinkedIn. Including the role or project, timeline, and team size helps him reply with specifics.",
  },

  testimonials: {
    heading: "Testimonials",
    carousel: "Testimonials",
    slide: "Testimonial {n} of {total}",
    show: "Show testimonial {n} of {total}",
    previous: "Previous testimonial",
    next: "Next testimonial",
    showing: "Showing testimonial {n} of {total}",
    // Quotes are the clients' own words and are never translated or reworded.
    quotesNotice: "Quotes are shown in the language they were written in.",
  },

  share: {
    site: "Share this site",
    app: "Share {app}",
    shareOn: "Share on",
    copied: "Link copied. Paste it in an {target} chat.",
    copyManually: "Copy this link: {url}",
  },

  errors: {
    notFoundTitle: "Page not found",
    notFoundBody:
      "The page you're looking for doesn't exist or has been moved.",
    goHome: "Go home",
    errorTitle: "This page didn't load",
    errorBody:
      "Something went wrong on our end. You can try refreshing or head back home.",
    tryAgain: "Try again",
  },

  // Search-result titles (≤60 characters) and descriptions (≤160) for each translated page, plus the
  // page-independent defaults. Keep "Rudresh Oza" and the role terms (FDE, GenAI, LangGraph) in Latin script.
  seo: {
    siteDescription:
      "Rudresh Oza is a Forward Deployed Engineer (FDE) in Jaipur, India building full-stack apps, Azure and AWS cloud platforms, and Generative AI agent systems.",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE), Cloud & GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer & GenAI Developer",
        description:
          "Hire Rudresh Oza, a Forward Deployed Engineer in Jaipur, India building GenAI agents, full-stack apps, and AWS and Azure cloud platforms for remote teams.",
      },
      "/about": {
        title: "About Rudresh Oza — Full-Stack, Cloud & GenAI Engineer",
        description:
          "Meet Rudresh Oza, a product-minded Forward Deployed Engineer in Jaipur, India with {years} years building web apps, cloud platforms, and AI-powered products.",
      },
      "/projects": {
        title: "Projects & Case Studies — GenAI, Cloud, Web | Rudresh Oza",
        description:
          "Case studies by Rudresh Oza: music-industry AI agents, a supply chain digital twin, booking platforms, mobile apps with on-device ML, and Next.js websites.",
      },
      "/training": {
        title: "GenAI, Full Stack & Databricks Training | Rudresh Oza",
        description:
          "Corporate training and online courses by Rudresh Oza in Jaipur, India: GenAI, full stack, backend, cloud, Databricks, and Forward Deployed Engineering.",
      },
      "/contact": {
        title: "Contact & Hire Rudresh Oza — Remote Developer, India",
        description:
          "Contact Rudresh Oza to hire a remote GenAI, full-stack, or cloud developer, book corporate training, or discuss Forward Deployed Engineer roles.",
      },
      "/forward-deployed-engineer": {
        title: "Forward Deployed Engineer (FDE) for Hire | Rudresh Oza",
        description:
          "Hire Rudresh Oza, a Forward Deployed Engineer in Jaipur, India building GenAI agents and cloud platforms for teams in the US, UK, Europe and China.",
      },
      "/genai-developer": {
        title: "GenAI Developer for Hire: LangGraph Agents | Rudresh Oza",
        description:
          "Hire Rudresh Oza, a GenAI developer building LangChain and LangGraph agents with RAG and tracing, working with teams in the US, UK, Europe and China.",
      },
      "/full-stack-developer": {
        title: "Full-Stack Developer for Hire: React & Node | Rudresh Oza",
        description:
          "Hire Rudresh Oza, a full-stack developer for React, Next.js, Node.js, FastAPI, AWS and Azure, working remotely with teams in the US, UK, Europe and China.",
      },
    },
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };
export type Messages = Widen<typeof en>;
