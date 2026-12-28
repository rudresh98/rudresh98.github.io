import type { Messages } from "./en";

export const es: Messages = {
  site: {
    availability: "Disponible para oportunidades remotas internacionales",
    location: "Jaipur, India",
    countries: {
      US: "Estados Unidos",
      CA: "Canadá",
      UK: "Reino Unido",
      DE: "Alemania",
      CH: "Suiza",
      SE: "Suecia",
      CN: "China",
      AU: "Australia",
      SG: "Singapur",
      NZ: "Nueva Zelanda",
      IN: "India",
    },
    regions: {
      "United States": "Estados Unidos",
      Canada: "Canadá",
      "United Kingdom": "Reino Unido",
      Europe: "Europa",
      China: "China",
      "Asia-Pacific": "Asia-Pacífico",
      India: "India",
    },
  },

  nav: {
    "/": {
      label: "Inicio",
      summary: "Forward Deployed Engineer · Cloud y GenAI",
    },
    "/about": { label: "Sobre mí", summary: "El ingeniero detrás del trabajo" },
    "/expertise": {
      label: "Especialidades",
      summary: "Habilidades en todo el stack",
    },
    "/experience": {
      label: "Experiencia",
      summary: "{years} años en roles de ingeniería",
    },
    "/projects": {
      label: "Proyectos",
      summary: "Casos de estudio y trabajo real con clientes",
    },
    "/snugbox": {
      label: "Snugbox",
      summary: "Mi app Android para guardar enlaces",
    },
    "/split-money": {
      label: "Split Money",
      summary: "Mi app Android para dividir gastos de viaje",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "Creador de currículums y plantillas",
    },
    "/certifications": {
      label: "Certificaciones",
      summary: "Credenciales verificables",
    },
    "/training": { label: "Formación", summary: "Cursos que imparto" },
    "/contact": { label: "Contacto", summary: "Iniciar una conversación" },
    "/accessibility": {
      label: "Accesibilidad",
      summary: "Preferencias de lectura y declaración",
    },
    "/account": {
      label: "Cuenta",
      summary: "Tu perfil y currículums guardados",
    },
  },

  chrome: {
    skipToContent: "Saltar al contenido principal",
    homeLabel: "Inicio de Rudresh Oza",
    letsTalk: "Hablemos",
    search: "Buscar",
    searchSite: "Buscar en el sitio",
    downloadResume: "Descargar CV",
    downloadResumePdf: "Descargar CV (PDF)",
    emailRudresh: "Escribir a Rudresh",
    backToTop: "Volver arriba",
    hire: "Contratar:",
    hireByRole: "Contratar por perfil",
    otherRoles: "Otros perfiles",
    also: "También:",
    madeWith: "Hecho con",
    love: "cariño",
    inIndia: "en India",
    footerTagline:
      "Creando software cuidado, sistemas inteligentes y productos digitales escalables.",
    mainNavigation: "Navegación principal",
    mobileNavigation: "Navegación móvil",
    menu: "Menú",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    previewTitle: "Vista previa: {page}",
    youAreHere: "Está aquí",
    switchToLight: "Cambiar a modo claro",
    switchToDark: "Cambiar a modo oscuro",
    language: "Idioma",
    languageMenu: "Elegir idioma",
    currentLanguage: "Idioma actual: {language}",
    englishOnlyNotice:
      "El contenido detallado de esta página solo está disponible en inglés.",
    opensInNewTab: "(se abre en una pestaña nueva)",
    translationNote:
      "Traducido con ayuda de IA. La versión en inglés es la original.",
    googleTranslate: "Más idiomas (Google Translate)",
    googleTranslateNote:
      "Traducción automática de Google. Puede ser inexacta, y la página se abre en el servicio de traducción de Google.",
  },

  palette: {
    placeholder: "Buscar páginas, proyectos, cursos, certificaciones…",
    empty: "Sin resultados. Pruebe con “GenAI”, “Databricks” o “contacto”.",
    groups: {
      MostLoving: "Producto más querido",
      Pages: "Páginas",
      Projects: "Proyectos",
      Courses: "Cursos",
      Certifications: "Certificaciones",
      Actions: "Acciones",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "Contratar: {role}",
    toggleTheme: "Cambiar tema",
    copyEmail: "Copiar correo",
    copied: "Copiado: {email}",
    emailIs: "Correo: {email}",
    opensInNewTab: "se abre en una pestaña nueva",
    navigate: "moverse",
    open: "abrir",
    close: "cerrar",
    signIn: "Iniciar sesión con Google",
    signOut: "Cerrar sesión",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "creando agentes GenAI, apps y plataformas cloud",
    description:
      "Trabajo dentro de los equipos de los clientes, desde la primera conversación hasta producción: hoy, soluciones de IA para la cadena de suministro como freelance y, antes, transfer y split de la plataforma de reservas de Anchor, utilizada por más de {clients} clientes",
    exploreWork: "Ver mi trabajo",
    highlights: "Logros profesionales",
    portraitAlt: "Rudresh Oza",
    facts: [
      {
        label: "Años de ingeniería profesional",
        context: "Desde 2020",
      },
      {
        label: "Clientes atendidos con transfer y split",
        context: "Full stack · Anchor",
      },
      {
        label: "Transacciones de canje en seis meses",
        context: "Impacto en el producto",
      },
      {
        label: "Transacciones de transfer y split más rápidas",
        context: "Rendimiento",
      },
      {
        label: "Alumnos formados en full stack y GenAI",
        context: "Formación · 5 años",
      },
    ],
  },

  work: {
    selectedHeading: "Trabajos destacados",
    selectedDescription:
      "Tres de {count} proyectos, cada uno con su arquitectura y el flujo de peticiones que ejecuta",
    viewAll: "Ver todos los proyectos ({count})",
    galleryHeading: "Proyectos y casos de estudio",
    galleryDescription: "{count} proyectos, con clientes como {clients}",
    caseStudies: "Casos de estudio",
    liveProducts: "Productos en producción",
    categoriesLabel: "Categorías de proyectos",
    categories: {
      All: "Todos",
      "Full Stack": "Full Stack",
      Mobile: "Móvil",
      Web: "Web",
      Cloud: "Cloud",
      GenAI: "GenAI",
      "Data Engineering": "Ingeniería de datos",
    },
    categoryCard: {
      GenAI: "IA generativa",
      Cloud: "Cloud e ingeniería",
    },
    projectOne: "{count} proyecto",
    projectMany: "{count} proyectos",
    inCategory: "en {category}",
    moreTech: "más tecnologías",
    client: "Cliente",
    requestFlow: "{title}: flujo de peticiones",
    exploreCaseStudy: "Ver caso de estudio",
    exploreCaseStudyAria: "Ver caso de estudio: {title}",
    caseStudy: "Caso de estudio",
    live: "En vivo",
    liveAria: "{label} de {title} (se abre en una pestaña nueva)",
    companyWebsites: "Sitios web corporativos",
    empty: "Aún no hay proyectos en esta categoría.",
    showAll: "Mostrar todos los proyectos",
    illustrative: "Arquitectura ilustrativa",
    layersHeading: "Las capas en las que trabajo",
    layersHint: "Seleccione una capa para ver lo que hago en ella",
    layersLabel: "Capas de ingeniería",
    layersLine1: "Un solo sistema.",
    layersLine2: "Muchas posibilidades.",
    layersCaption: "Full stack · Cloud · IA · Datos",
  },

  globe: {
    heading: "Clientes en once países",
    description:
      "Incluye nueve ciudades de India. Seleccione un lugar para girar el globo hasta él.",
    countriesLabel: "Países de los clientes",
    canvasLabel:
      "La Tierra con marcadores de los países de los clientes; selección: {country}",
    pause: "Pausar la rotación del globo",
    resume: "Reanudar la rotación del globo",
    credit: "Imágenes de la Tierra: NASA Earth Observatory",
    earthAlt: "La Tierra con sus continentes",
  },

  collab: {
    description:
      "Con base en {location}, en horario {timezone}, y clientes en once países. Envíe un puesto, el resumen de un proyecto o una consulta.",
    contact: "Contactar",
    downloadResume: "Descargar CV",
    linkedin: "Conectar en LinkedIn",
  },

  about: {
    howIWork: "Cómo trabajo",
    hireAs:
      "Puede contratarme como {fde}, {genai} o {fullstack} para equipos de EE. UU., Reino Unido, Europa y China.",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "desarrollador de GenAI",
      fullstack: "desarrollador full-stack",
    },
    paragraph1:
      "Soy Rudresh, ingeniero de software con {years} años de experiencia creando aplicaciones web, software empresarial, plataformas en la nube y soluciones basadas en IA.",
    paragraph2:
      "Mi trabajo abarca todo el ciclo de ingeniería: desde el diseño de interfaces y servicios de backend hasta el desarrollo de flujos de IA y la mejora de la fiabilidad en producción.",
    paragraph3:
      "Disfruto resolviendo problemas complejos, creando arquitecturas mantenibles y colaborando con equipos distribuidos para entregar productos que generen un valor real para el negocio.",
    moreAboutMe: "Más sobre mí",
    principles: [
      {
        title: "Escalable por diseño",
        text: "Crear sistemas mantenibles que evolucionen con las necesidades del negocio.",
      },
      {
        title: "IA con propósito",
        text: "Usar modelos de lenguaje y flujos agénticos para resolver problemas prácticos.",
      },
      {
        title: "Fiable en producción",
        text: "Dar prioridad a la observabilidad, el rendimiento y la fiabilidad operativa.",
      },
      {
        title: "Compromiso más allá del código",
        text: "Contribuir en arquitectura, implementación, despliegue y mejora continua.",
      },
    ],
    eyebrow: "La persona detrás del código",
    title: "Ingeniería con mentalidad de producto.",
    description:
      "Arquitectura bien pensada, IA práctica y responsabilidad desde la primera idea hasta producción.",
    figure: "Fig. 01 — Retrato",
    illustrated: "Ilustrado",
    portraitAlt: "Retrato ilustrado de Rudresh Oza",
    hubYears: "{years} años",
    hubCaption: "Cloud y GenAI",
    philosophyEyebrow: "Filosofía de ingeniería",
    philosophyHeading: "Simplicidad. Escala. Impacto.",
    philosophy: [
      {
        title: "Arquitectura antes que complejidad",
        text: "Elegir el nivel de abstracción adecuado y diseñar pensando en el mantenimiento.",
      },
      {
        title: "El rendimiento como funcionalidad",
        text: "Crear aplicaciones ágiles con APIs, acceso a datos y renderizado eficientes.",
      },
      {
        title: "Sistemas inteligentes, resultados prácticos",
        text: "Integrar IA cuando resuelve un problema de negocio relevante.",
      },
      {
        title: "Responsabilidad de principio a fin",
        text: "Cuidar la calidad, las pruebas, la observabilidad, el despliegue y la iteración.",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "Trayectoria",
      title: "Experiencia creando y evolucionando software.",
      description:
        "{years} años de responsabilidad en ingeniería y más de {students} alumnos formados, desde experiencias web de cara al cliente hasta plataformas cloud y agentes inteligentes. {definition}",
    },
    certifications: {
      eyebrow: "Credenciales",
      title: "Certificado en cloud, datos e IA.",
      description:
        "Certificaciones del sector que respaldan el trabajo práctico de ingeniería, cada una verificable con su emisor.",
    },
    training: {
      eyebrow: "Formación y mentoría",
      title: "Enseñar lo que construyo en producción.",
      description:
        "Más de {students} alumnos y profesionales formados durante {trainingYears} años en desarrollo web full stack e IA generativa, con itinerarios específicos de backend y diseño de bases de datos, infraestructura cloud, Databricks y Forward Deployed Engineering.",
    },
    accessibility: {
      eyebrow: "Accesibilidad",
      title: "Lea este sitio a su manera.",
      description:
        "Ajuste el tamaño del texto, el contraste, el movimiento y la tipografía. Los cambios se aplican al instante en todas las páginas y se quedan en este dispositivo.",
    },
  },

  experienceExtras: {
    education: "Formación académica",
    degree: "Grado en Ingeniería · Informática",
    trainingEyebrow: "Formación y mentoría",
    studentsTrained: "Alumnos formados",
    viewTraining: "Ver formación y cursos",
  },

  contact: {
    eyebrow: "Contacto",
    title: "Construyamos algo con sentido.",
    description:
      "¿Tiene una oportunidad que involucre ingeniería full stack, plataformas cloud, IA generativa o sistemas de datos? Con gusto hablaremos.",
    heading: "Una conversación es un buen comienzo.",
    intro:
      "Me interesan los equipos remotos internacionales que valoren la calidad de la ingeniería, la responsabilidad, la colaboración y el aprendizaje continuo.",
    downloadResume: "Descargar CV",
    nameLabel: "Nombre",
    namePlaceholder: "Su nombre",
    emailLabel: "Correo de trabajo",
    emailPlaceholder: "usted@empresa.com",
    subjectLabel: "Asunto",
    subjectPlaceholder: "Una oportunidad para construir juntos",
    messageLabel: "Mensaje",
    messagePlaceholder: "Cuénteme sobre su equipo o proyecto…",
    errorName: "Introduzca su nombre.",
    errorEmail: "Introduzca un correo electrónico válido.",
    errorSubject: "Introduzca un asunto.",
    errorMessage: "Escriba su mensaje.",
    signIn: "Iniciar sesión con Google",
    signInPrompt: "para rellenar su nombre y correo.",
    draftNote:
      "Abre un borrador en su aplicación de correo. El mensaje solo se envía cuando usted envía el correo.",
    submit: "Abrir borrador de correo",
    submitting: "Abriendo borrador…",
    draftReady:
      "Su borrador está listo. Envíelo desde su aplicación de correo para completar el mensaje.",
    draftFailed:
      "No se pudo abrir su aplicación de correo. Escriba directamente a {email}.",
  },

  faq: {
    eyebrow: "Preguntas",
    title: "Preguntas frecuentes",
    fdeDefinition:
      "Un Forward Deployed Engineer (FDE) es un ingeniero de software que trabaja directamente dentro del equipo de un cliente para convertir un producto o una plataforma de IA en una solución funcional para ese cliente.",
    certificationItem: "{name} ({issuer})",
    courseHours: "{title} ({hours} horas)",
    about: [
      {
        question: "¿Qué es un Forward Deployed Engineer?",
        answer:
          "{definition} Un FDE define el problema junto con los usuarios, desarrolla e integra el software y acompaña hasta el despliegue en producción, combinando habilidades full stack, cloud y de trato con el cliente.",
      },
      {
        question: "¿A qué se dedica Rudresh Oza?",
        answer:
          "{name} es {role} en {location}. Crea agentes de IA generativa con LangChain y LangGraph, aplicaciones web full stack con React, Node.js y FastAPI y plataformas cloud en AWS y Azure, para clientes como {clients}.",
      },
      {
        question: "¿Cuánta experiencia tiene Rudresh Oza?",
        answer:
          "{name} cuenta con {years} años de ingeniería de software profesional desde {year}, en HornBlower Encore Studio, RevDau Industries, Celebal Technologies y como freelance. Además, ha dedicado {trainingYears} años a formar a más de {students} alumnos y profesionales.",
      },
      {
        question: "¿Qué certificaciones tiene Rudresh Oza?",
        answer:
          "{name} cuenta con {count} certificaciones verificables: {list}.",
      },
    ],
    contact: [
      {
        question: "¿Está Rudresh Oza disponible para trabajo remoto?",
        answer:
          "Sí. {name} está abierto a oportunidades remotas internacionales y trabaja desde {location} en horario {timezone}. Ha trabajado para clientes de once países y también está disponible de forma presencial en Jaipur.",
      },
      {
        question: "¿Para qué puedo contactar con Rudresh Oza?",
        answer:
          "Puestos de Forward Deployed Engineer con equipos internacionales, proyectos de agentes GenAI y RAG, aplicaciones web y móviles full stack, plataformas cloud en AWS y Azure, ingeniería de datos con Databricks y formación para empresas o universidades.",
      },
      {
        question: "¿Cómo contacto con Rudresh Oza?",
        answer:
          "Escriba a {email}, use el formulario de contacto de esta página (abre un borrador en su aplicación de correo) o envíe un mensaje por LinkedIn. Indicar el puesto o proyecto, los plazos y el tamaño del equipo ayuda a Rudresh a responder con detalle.",
      },
    ],
    training: [
      {
        question: "¿Qué formatos de formación ofrece Rudresh Oza?",
        answer:
          "Rudresh ofrece {count} formatos: {list}. Los cursos se imparten en línea o de forma presencial, y cada uno parte de trabajo real con clientes en producción, no de demos.",
      },
      {
        question: "¿Cuánto duran los cursos?",
        answer:
          "Los {count} cursos principales duran entre {min} y {max} horas: {list}.",
      },
      {
        question:
          "¿Cómo reservo una formación para un equipo o una universidad?",
        answer:
          "Envíe una consulta de formación por correo o use la página de contacto indicando el público, los objetivos y el formato preferido. Rudresh propondrá la estructura de curso y los módulos adecuados para su grupo.",
      },
    ],
  },

  roles: {
    contact: "Contactar",
    seeCaseStudies: "Ver los casos de estudio",
    proofEyebrow: "Pruebas",
    workHeading: "Trabajo que lo demuestra",
    stackEyebrow: "Stack",
    stackHeading: "Con qué construyo",
    whereEyebrow: "Dónde",
    whereHeading: "Trabajo con equipos de EE. UU., Reino Unido, Europa y China",
    whereDescription:
      "He entregado trabajo para clientes de estas regiones y trabajo en remoto desde Jaipur, India, en horario IST (UTC+5:30).",
    credentialsEyebrow: "Credenciales",
    credentialsHeading: "Certificaciones verificadas",
    verify: "Verificar credencial",
    alsoTeach: "También lo enseño: vea el curso {course}.",
    faqEyebrow: "Preguntas de contratación",
    faqTitle: "Contratar a {role}",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Contratar a un Forward Deployed Engineer",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza trabaja así desde {location}: dentro del equipo del cliente, desde la primera conversación hasta producción, creando agentes GenAI, productos full stack y plataformas cloud. Ha trabajado para clientes de Estados Unidos, Reino Unido, Europa y China.",
      leadQuestion: "¿Qué es un Forward Deployed Engineer?",
      leadAnswer:
        "{definition} Rudresh Oza define el problema junto con los usuarios, desarrolla e integra el software y acompaña hasta el despliegue en producción.",
    },
    genai: {
      label: "Desarrollador GenAI",
      eyebrow: "Contratar a un desarrollador GenAI",
      title: "Desarrollador GenAI",
      occupation: "desarrollador de IA generativa",
      intro:
        "Rudresh Oza crea agentes de IA generativa con LangChain y LangGraph: agentes conectados a herramientas, con memoria, estado con checkpoints, salidas estructuradas y ejecución trazada. Trabaja desde {location} con equipos de Estados Unidos, Reino Unido, Europa y China.",
      leadQuestion: "¿Qué crea Rudresh Oza como desarrollador GenAI?",
      leadAnswer:
        "Agentes conectados a herramientas con LangChain y LangGraph, con memoria, estado con checkpoints, salidas estructuradas y ejecución trazada. Ejemplos: {examples}.",
    },
    fullstack: {
      label: "Desarrollador Full-Stack",
      eyebrow: "Contratar a un desarrollador full-stack",
      title: "Desarrollador Full-Stack",
      occupation: "desarrollador full-stack",
      intro:
        "Rudresh Oza es desarrollador full-stack con {years} años de experiencia: interfaces con React y Next.js, servicios con Node.js y FastAPI y plataformas cloud en Azure y AWS. Su trabajo incluye transfer y split para más de {clients} clientes, paneles analíticos y funcionalidades de IA. Trabaja en remoto desde {location} con equipos de Estados Unidos, Reino Unido, Europa y China.",
      leadQuestion: "¿Qué crea Rudresh Oza como desarrollador full-stack?",
      leadAnswer:
        "Interfaces con React y Next.js, servicios con Node.js y FastAPI y plataformas cloud en Azure y AWS. Ejemplos: {examples}.",
    },
    regionQuestion:
      "¿Trabaja Rudresh Oza con equipos de EE. UU., Reino Unido, Europa y China?",
    regionAnswer:
      "Sí. Ha trabajado para clientes de {countries}, y {availability}. Tiene su base en {location}, en horario {timezone}.",
    projectsQuestion: "¿Qué proyectos muestran su trabajo como {occupation}?",
    projectsAnswer:
      "{examples}. Cada uno cuenta con un caso de estudio que detalla la arquitectura y su aportación.",
    hireQuestion: "¿Cómo puedo contratar a Rudresh Oza como {occupation}?",
    hireAnswer:
      "Escriba a {email}, use la página de contacto o envíe un mensaje por LinkedIn. Indicar el puesto o proyecto, los plazos y el tamaño del equipo ayuda a Rudresh a responder con detalle.",
  },

  testimonials: {
    heading: "Testimonios",
    carousel: "Testimonios",
    slide: "Testimonio {n} de {total}",
    show: "Mostrar testimonio {n} de {total}",
    previous: "Testimonio anterior",
    next: "Testimonio siguiente",
    showing: "Mostrando testimonio {n} de {total}",
    quotesNotice:
      "Las citas se muestran en el idioma original en que se escribieron (inglés).",
  },

  share: {
    site: "Compartir este sitio",
    app: "Compartir {app}",
    shareOn: "Compartir en",
    copied: "Enlace copiado. Péguelo en un chat de {target}.",
    copyManually: "Copie este enlace: {url}",
  },

  a11y: {
    displayHeading: "Ajustes de visualización",
    savedNote:
      "Se guardan solo en este navegador; no se envía nada a ningún sitio.",
    textSize: "Tamaño del texto",
    sizes: { default: "Predeterminado", large: "Grande", larger: "Más grande" },
    settings: {
      reduceMotion: {
        label: "Reducir movimiento",
        description:
          "Detiene el globo giratorio, las líneas dibujadas al desplazarse, el coche en marcha, los efectos al pasar el cursor y la transición de tema.",
      },
      highContrast: {
        label: "Alto contraste",
        description:
          "Texto más oscuro, bordes más marcados y superficies sólidas en los temas claro y oscuro.",
      },
      readableFont: {
        label: "Fuente legible",
        description:
          "Cambia a Atkinson Hyperlegible, diseñada para personas con baja visión, con más espacio entre letras y líneas.",
      },
      underlineLinks: {
        label: "Subrayar enlaces",
        description:
          "Subraya los enlaces dentro del texto para que no dependan solo del color.",
      },
    },
    deviceMotion:
      "Su dispositivo ya solicita reducir el movimiento, por lo que permanece activado.",
    reset: "Restablecer valores predeterminados",
    savedStatus: "Guardado en este dispositivo.",
    resetStatus: "Ajustes restablecidos a los valores predeterminados.",
    statementEyebrow: "Declaración de accesibilidad",
    statementHeading: "Lo que el sitio ya ofrece.",
    features: [
      {
        title: "Navegación con teclado",
        detail:
          "Se puede acceder a enlaces, botones y controles con la tecla Tab, y muestran un contorno de foco visible.",
      },
      {
        title: "Paleta de comandos",
        detail:
          "Pulse ⌘K o Ctrl+K para buscar y saltar a cualquier página, proyecto, curso o certificación.",
      },
      {
        title: "Su ajuste de movimiento",
        detail:
          "Si su dispositivo solicita reducir el movimiento, las animaciones se detienen sin que tenga que cambiar nada aquí.",
      },
      {
        title: "Decoración discreta",
        detail:
          "Los trazos decorativos, diagramas e iconos se ocultan a los lectores de pantalla, y los botones que solo tienen icono llevan etiqueta.",
      },
      {
        title: "Temas claro y oscuro",
        detail:
          "Cambie de tema desde la cabecera o la paleta de comandos; su elección se recuerda en este dispositivo.",
      },
      {
        title: "Enlace para saltar",
        detail:
          "Al pulsar Tab, lo primero que aparece es un enlace que salta la cabecera y lleva al contenido principal.",
      },
      {
        title: "Idiomas",
        detail:
          "El sitio está disponible en {count} idiomas, y se puede cambiar desde la cabecera o el pie de página. Cada página declara su idioma para que los lectores de pantalla la pronuncien correctamente, y el contenido solo en inglés dentro de una página traducida se marca como inglés.",
      },
    ],
    feedback: "¿Ha encontrado algo difícil de usar? {link} y lo revisaré.",
    feedbackLink: "Escriba a {email}",
    feedbackSubject: "Comentarios sobre accesibilidad",
  },

  errors: {
    notFoundTitle: "Página no encontrada",
    notFoundBody: "La página que busca no existe o se ha movido.",
    goHome: "Ir al inicio",
    errorTitle: "Esta página no se ha cargado",
    errorBody:
      "Ha ocurrido un error por nuestra parte. Puede actualizar la página o volver al inicio.",
    tryAgain: "Reintentar",
  },

  seo: {
    siteDescription:
      "Rudresh Oza es Forward Deployed Engineer (FDE) en Jaipur, India: crea aplicaciones full-stack, plataformas cloud en Azure y AWS y sistemas de agentes de IA generativa.",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE), Cloud y GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer y desarrollo GenAI",
        description:
          "Contrate a Rudresh Oza, Forward Deployed Engineer en Jaipur (India): agentes GenAI, apps full-stack y plataformas cloud en AWS y Azure para equipos remotos.",
      },
      "/about": {
        title: "Sobre Rudresh Oza — Ingeniero Full-Stack, Cloud y GenAI",
        description:
          "Conozca a Rudresh Oza, Forward Deployed Engineer con mentalidad de producto en Jaipur (India) y {years} años creando apps web, plataformas cloud y productos con IA.",
      },
      "/projects": {
        title: "Proyectos y casos de estudio: GenAI, Cloud | Rudresh Oza",
        description:
          "Casos de estudio de Rudresh Oza: agentes de IA para la música, gemelo digital de cadena de suministro, plataformas de reservas, apps móviles con ML y webs.",
      },
      "/training": {
        title: "Formación en GenAI, Full Stack y Databricks | Rudresh Oza",
        description:
          "Formación para empresas y cursos en línea de Rudresh Oza desde Jaipur (India): GenAI, full stack, backend, cloud, Databricks y Forward Deployed Engineering.",
      },
      "/contact": {
        title: "Contactar y contratar a Rudresh Oza — Desarrollador remoto",
        description:
          "Contacte con Rudresh Oza para contratar a un desarrollador GenAI, full-stack o cloud en remoto, pedir formación o hablar de puestos de FDE.",
      },
      "/forward-deployed-engineer": {
        title: "Contratar Forward Deployed Engineer (FDE) | Rudresh Oza",
        description:
          "Contrate a Rudresh Oza, Forward Deployed Engineer en Jaipur (India): agentes GenAI y plataformas cloud para equipos de EE. UU., Reino Unido, Europa y China.",
      },
      "/genai-developer": {
        title: "Contratar desarrollador GenAI: LangGraph | Rudresh Oza",
        description:
          "Contrate a Rudresh Oza, desarrollador GenAI de agentes con LangChain y LangGraph, RAG y trazabilidad, para equipos de EE. UU., Reino Unido, Europa y China.",
      },
      "/full-stack-developer": {
        title: "Contratar desarrollador Full-Stack | Rudresh Oza",
        description:
          "Contrate a Rudresh Oza, desarrollador full-stack (React, Next.js, Node.js, FastAPI, AWS, Azure) en remoto para equipos de EE. UU., Reino Unido, Europa y China.",
      },
    },
  },
};
