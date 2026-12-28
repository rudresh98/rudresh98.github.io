// Simplified Chinese. Same keys and {placeholders} as en.ts; the role title stays in English.
import type { Messages } from "./en";

export const zh: Messages = {
  site: {
    availability: "欢迎国际远程合作机会",
    location: "印度斋浦尔",
    countries: {
      US: "美国",
      CA: "加拿大",
      UK: "英国",
      DE: "德国",
      CH: "瑞士",
      SE: "瑞典",
      CN: "中国",
      AU: "澳大利亚",
      SG: "新加坡",
      NZ: "新西兰",
      IN: "印度",
    },
    regions: {
      "United States": "美国",
      Canada: "加拿大",
      "United Kingdom": "英国",
      Europe: "欧洲",
      China: "中国",
      "Asia-Pacific": "亚太地区",
      India: "印度",
    },
  },

  nav: {
    "/": {
      label: "首页",
      summary: "Forward Deployed Engineer · 云与 GenAI",
    },
    "/about": { label: "关于", summary: "作品背后的工程师" },
    "/expertise": { label: "专长", summary: "全栈技能一览" },
    "/experience": {
      label: "经历",
      summary: "{years} 年工程岗位经验",
    },
    "/projects": {
      label: "项目",
      summary: "案例研究与线上客户项目",
    },
    "/snugbox": { label: "Snugbox", summary: "我的 Android 链接收藏应用" },
    "/split-money": {
      label: "Split Money",
      summary: "我的 Android 旅行分账应用",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "简历生成器与模板",
    },
    "/certifications": {
      label: "认证",
      summary: "可验证的资质",
    },
    "/training": { label: "培训", summary: "我讲授的课程" },
    "/contact": { label: "联系", summary: "开启一次交流" },
    "/accessibility": {
      label: "无障碍",
      summary: "阅读偏好与说明",
    },
    "/account": {
      label: "账户",
      summary: "您的个人资料和保存的简历",
    },
  },

  chrome: {
    skipToContent: "跳到主要内容",
    homeLabel: "Rudresh Oza 首页",
    letsTalk: "联系我",
    search: "搜索",
    searchSite: "搜索本站",
    downloadResume: "下载简历",
    downloadResumePdf: "下载简历（PDF）",
    emailRudresh: "给 Rudresh 发邮件",
    backToTop: "回到顶部",
    hire: "招聘：",
    hireByRole: "按岗位招聘",
    otherRoles: "其他岗位",
    also: "另见：",
    madeWith: "用",
    love: "爱",
    inIndia: "在印度打造",
    footerTagline: "打造用心的软件、智能系统与可扩展的数字产品。",
    mainNavigation: "主导航",
    mobileNavigation: "移动端导航",
    menu: "菜单",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    previewTitle: "{page}预览",
    youAreHere: "当前位置",
    switchToLight: "切换到浅色模式",
    switchToDark: "切换到深色模式",
    language: "语言",
    languageMenu: "选择语言",
    currentLanguage: "当前语言：{language}",
    englishOnlyNotice: "本页的详细内容仅提供英文版本。",
    opensInNewTab: "（在新标签页打开）",
    translationNote: "本页由 AI 辅助翻译，英文版为原文。",
    googleTranslate: "更多语言（Google 翻译）",
    googleTranslateNote:
      "由 Google 提供机器翻译，可能不准确；页面将在 Google 翻译服务中打开。",
  },

  palette: {
    placeholder: "搜索页面、项目、课程、认证…",
    empty: "没有匹配结果。试试“GenAI”、“Databricks”或“联系”。",
    groups: {
      MostLoving: "最受欢迎产品",
      Pages: "页面",
      Projects: "项目",
      Courses: "课程",
      Certifications: "认证",
      Actions: "操作",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "聘请 {role}",
    toggleTheme: "切换主题",
    copyEmail: "复制邮箱",
    copied: "已复制 {email}",
    emailIs: "邮箱：{email}",
    opensInNewTab: "在新标签页打开",
    navigate: "选择",
    open: "打开",
    close: "关闭",
    signIn: "使用 Google 登录",
    signOut: "退出登录",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "打造 GenAI 智能体、应用与云平台",
    description:
      "我深入客户团队工作，从第一次沟通一直到上线生产：目前以自由职业者身份开发 AI 供应链方案，此前负责 Anchor 预订平台的转账与分摊功能，服务 {clients}+ 家客户",
    exploreWork: "查看我的作品",
    highlights: "职业亮点",
    portraitAlt: "Rudresh Oza",
    facts: [
      { label: "年专业工程经验", context: "自 2020 年起" },
      {
        label: "家客户使用转账与分摊功能",
        context: "全栈 · Anchor",
      },
      {
        label: "六个月内的兑换交易笔数",
        context: "产品成效",
      },
      { label: "转账与分摊交易速度提升", context: "性能" },
      {
        label: "名学员完成全栈与 GenAI 培训",
        context: "培训 · 5 年",
      },
    ],
  },

  work: {
    selectedHeading: "精选作品",
    selectedDescription: "{count} 个项目中的三个，每个都附有架构及其请求流程",
    viewAll: "查看全部项目（{count}）",
    galleryHeading: "项目与案例研究",
    galleryDescription: "共 {count} 个项目，客户包括 {clients}",
    caseStudies: "案例研究",
    liveProducts: "已上线产品",
    categoriesLabel: "项目分类",
    categories: {
      All: "全部",
      "Full Stack": "全栈",
      Mobile: "移动端",
      Web: "网站",
      Cloud: "云",
      GenAI: "GenAI",
      "Data Engineering": "数据工程",
    },
    categoryCard: {
      GenAI: "生成式 AI",
      Cloud: "云与工程",
    },
    projectOne: "{count} 个项目",
    projectMany: "{count} 个项目",
    inCategory: "分类：{category}",
    moreTech: "更多技术",
    client: "客户",
    requestFlow: "{title}：请求流程",
    exploreCaseStudy: "查看案例研究",
    exploreCaseStudyAria: "查看案例研究：{title}",
    caseStudy: "案例研究",
    live: "在线",
    liveAria: "{title}的{label}（在新标签页打开）",
    companyWebsites: "企业网站",
    empty: "该分类下暂无项目。",
    showAll: "显示全部项目",
    illustrative: "架构示意",
    layersHeading: "我覆盖的各个层面",
    layersHint: "选择一个层面，了解我在其中的工作",
    layersLabel: "工程层面",
    layersLine1: "一个系统。",
    layersLine2: "无限可能。",
    layersCaption: "全栈 · 云 · AI · 数据",
  },

  globe: {
    heading: "客户遍及十一个国家",
    description: "其中包括印度的九座城市。选择一个地点，地球仪会转向该处。",
    countriesLabel: "客户所在国家",
    canvasLabel: "标有客户国家的地球；已选中{country}",
    pause: "暂停地球仪旋转",
    resume: "继续地球仪旋转",
    earthAlt: "显示各大洲的地球",
    credit: "地球影像：NASA Earth Observatory",
  },

  collab: {
    description:
      "常驻{location}，使用{timezone}时区，客户遍及十一个国家。欢迎发来职位、项目简介或任何问题。",
    contact: "联系我",
    downloadResume: "下载简历",
    linkedin: "在 LinkedIn 上联系",
  },

  about: {
    howIWork: "我的工作方式",
    hireAs:
      "欢迎聘请我担任 {fde}、{genai}或{fullstack}，为美国、英国、欧洲和中国的团队服务。",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "GenAI 开发者",
      fullstack: "全栈开发者",
    },
    paragraph1:
      "我是 Rudresh，一名软件工程师，拥有 {years} 年构建 Web 应用、企业软件、云平台和 AI 解决方案的经验。",
    paragraph2:
      "我的工作涵盖完整的工程生命周期，从设计界面和后端服务，到开发 AI 工作流和提升生产环境的可靠性。",
    paragraph3:
      "我喜欢解决复杂问题，设计易于维护的架构，并与分布式团队协作，交付能创造真实业务价值的产品。",
    moreAboutMe: "更多关于我",
    principles: [
      {
        title: "为扩展而设计",
        text: "构建可维护的系统，随业务需求一同演进。",
      },
      {
        title: "有目的的 AI",
        text: "用语言模型和智能体工作流解决实际问题。",
      },
      {
        title: "生产环境中可靠",
        text: "注重可观测性、性能与运行可靠性。",
      },
      {
        title: "责任不止于代码",
        text: "参与架构、实现、部署与持续改进的各个环节。",
      },
    ],
    eyebrow: "代码背后的人",
    title: "以产品思维做工程。",
    description: "深思熟虑的架构、务实的 AI，从最初的想法到上线生产全程负责。",
    figure: "图 01 — 肖像",
    illustrated: "插画",
    portraitAlt: "Rudresh Oza 的插画肖像",
    hubYears: "{years} 年",
    hubCaption: "云与 GenAI",
    philosophyEyebrow: "工程理念",
    philosophyHeading: "简洁。规模。影响。",
    philosophy: [
      {
        title: "先有架构，再谈复杂",
        text: "选择恰当的抽象层级，以可维护性为目标来设计。",
      },
      {
        title: "性能即功能",
        text: "通过高效的 API、数据访问和渲染，构建响应迅速的应用。",
      },
      {
        title: "智能系统，务实成果",
        text: "只在能解决有意义的业务问题时才引入 AI。",
      },
      {
        title: "从开始到上线全程负责",
        text: "关注质量、测试、可观测性、部署与迭代。",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "职业经历",
      title: "构建并演进软件的经验。",
      description:
        "{years} 年的工程责任担当，培训学员 {students}+ 名，从面向用户的网页体验到云平台和智能体。{definition}",
    },
    certifications: {
      eyebrow: "资质认证",
      title: "获得云、数据与 AI 领域认证。",
      description: "行业认证为实战工程工作提供佐证，每一项都可向颁发机构核实。",
    },
    training: {
      eyebrow: "培训与指导",
      title: "传授我在生产环境中构建的经验。",
      description:
        "{trainingYears} 年间培训学员和从业者 {students}+ 名，内容涵盖全栈 Web 开发和生成式 AI，并设有后端与数据库设计、云基础设施、Databricks 以及 Forward Deployed Engineering 专项课程。",
    },
    accessibility: {
      eyebrow: "无障碍",
      title: "按您的方式阅读本站。",
      description:
        "可调整字号、对比度、动效和字体。更改立即在每个页面生效，并保存在此设备上。",
    },
  },

  a11y: {
    displayHeading: "显示设置",
    savedNote: "仅保存在此浏览器中，不会发送到任何地方。",
    textSize: "字号",
    sizes: { default: "默认", large: "较大", larger: "更大" },
    settings: {
      reduceMotion: {
        label: "减少动效",
        description:
          "停止旋转的地球仪、滚动绘制的线条、行驶的汽车、悬停抬升效果和主题切换动画。",
      },
      highContrast: {
        label: "高对比度",
        description:
          "在浅色和深色主题下，使用更深的文字、更明显的边框和纯色背景。",
      },
      readableFont: {
        label: "易读字体",
        description:
          "切换为专为低视力读者设计的 Atkinson Hyperlegible 字体，并加大间距。",
      },
      underlineLinks: {
        label: "链接加下划线",
        description: "为正文中的链接添加下划线，不再仅靠颜色区分。",
      },
    },
    deviceMotion: "您的设备已要求减少动效，因此该选项保持开启。",
    reset: "恢复默认设置",
    savedStatus: "已保存在此设备上。",
    resetStatus: "设置已恢复为默认值。",
    statementEyebrow: "无障碍说明",
    statementHeading: "本站已经做到的。",
    features: [
      {
        title: "键盘导航",
        detail: "链接、按钮和控件都可通过 Tab 键到达，并显示清晰的焦点轮廓。",
      },
      {
        title: "命令面板",
        detail: "按 ⌘K 或 Ctrl+K，即可搜索并跳转到任何页面、项目、课程或认证。",
      },
      {
        title: "遵循您的动效设置",
        detail: "如果您的设备要求减少动效，动画会自动停止，无需在此另行设置。",
      },
      {
        title: "安静的装饰",
        detail:
          "装饰性线条、图示和图标对屏幕阅读器隐藏，仅含图标的按钮都带有文字标签。",
      },
      {
        title: "浅色与深色主题",
        detail: "可在页眉或命令面板中切换主题，您的选择会保存在此设备上。",
      },
      {
        title: "跳转链接",
        detail: "按 Tab 键后的第一个焦点是一个链接，可跳过页眉直达主要内容。",
      },
      {
        title: "多语言",
        detail:
          "本站提供 {count} 种语言，可在页眉或页脚切换。每个页面都声明了所用语言，便于屏幕阅读器正确朗读；翻译页面中仅有英文的内容会标注为英文。",
      },
    ],
    feedback: "发现不好用的地方？请{link}，我会跟进处理。",
    feedbackLink: "发邮件至 {email}",
    feedbackSubject: "无障碍反馈",
  },

  experienceExtras: {
    education: "教育背景",
    degree: "技术学士 · 计算机科学",
    trainingEyebrow: "培训与指导",
    studentsTrained: "培训学员",
    viewTraining: "查看培训与课程",
  },

  contact: {
    eyebrow: "联系我",
    title: "一起打造有意义的产品。",
    description:
      "有涉及全栈工程、云平台、生成式 AI 或数据系统的机会吗？很期待与您交流。",
    heading: "先聊一聊，是个好的开始。",
    intro: "我希望加入重视工程质量、责任担当、协作和持续学习的国际远程团队。",
    downloadResume: "下载简历",
    nameLabel: "姓名",
    namePlaceholder: "您的姓名",
    emailLabel: "工作邮箱",
    emailPlaceholder: "you@company.com",
    subjectLabel: "主题",
    subjectPlaceholder: "一起合作的机会",
    messageLabel: "留言",
    messagePlaceholder: "请介绍一下您的团队或项目…",
    errorName: "请填写您的姓名。",
    errorEmail: "请填写有效的邮箱地址。",
    errorSubject: "请填写主题。",
    errorMessage: "请填写留言内容。",
    signIn: "使用 Google 登录",
    signInPrompt: "即可自动填写姓名和邮箱。",
    draftNote:
      "将在您的邮件应用中打开一封草稿。只有您发送邮件后，消息才会送出。",
    submit: "打开邮件草稿",
    submitting: "正在打开草稿…",
    draftReady: "邮件草稿已准备好。请在邮件应用中发送，以完成留言。",
    draftFailed: "无法打开邮件应用。请直接发邮件至 {email}。",
  },

  faq: {
    eyebrow: "常见问题",
    title: "常见问题解答",
    fdeDefinition:
      "Forward Deployed Engineer（FDE）是直接加入客户团队的软件工程师，负责把产品或 AI 平台落地为适合该客户的可用方案。",
    certificationItem: "{name}（{issuer}）",
    courseHours: "{title}（{hours} 小时）",
    about: [
      {
        question: "什么是 Forward Deployed Engineer？",
        answer:
          "{definition} FDE 会与用户一起界定问题，构建并集成软件，并全程跟进到生产上线，综合运用全栈、云和客户沟通能力。",
      },
      {
        question: "Rudresh Oza 做什么工作？",
        answer:
          "{name} 是常驻{location}的 {role}。使用 LangChain 和 LangGraph 构建生成式 AI 智能体，用 React、Node.js 和 FastAPI 开发全栈 Web 应用，并在 AWS 和 Azure 上搭建云平台，客户包括 {clients}。",
      },
      {
        question: "Rudresh Oza 有多少年经验？",
        answer:
          "{name} 自 {year} 年起从事专业软件工程，已有 {years} 年经验，先后任职于 HornBlower Encore Studio、RevDau Industries、Celebal Technologies，并担任自由职业者。同时，还用 {trainingYears} 年时间培训了 {students}+ 名学员和从业者。",
      },
      {
        question: "Rudresh Oza 持有哪些认证？",
        answer: "{name} 持有 {count} 项可验证的认证：{list}。",
      },
    ],
    contact: [
      {
        question: "Rudresh Oza 可以远程工作吗？",
        answer:
          "可以。{name} 欢迎国际远程合作机会，在{location}工作，使用{timezone}时区。已为十一个国家的客户交付项目，也可在斋浦尔现场工作。",
      },
      {
        question: "可以就哪些事宜联系 Rudresh Oza？",
        answer:
          "包括：与国际团队合作的 Forward Deployed Engineer 岗位、GenAI 智能体与 RAG 项目、全栈 Web 与移动应用、AWS 和 Azure 云平台、Databricks 数据工程，以及企业或校园培训。",
      },
      {
        question: "如何联系 Rudresh Oza？",
        answer:
          "发邮件至 {email}，使用本页的联系表单（会在您的邮件应用中打开草稿），或通过 LinkedIn 发消息。若能说明岗位或项目、时间安排和团队规模，Rudresh 可以更具体地回复。",
      },
    ],
    training: [
      {
        question: "Rudresh Oza 提供哪些培训形式？",
        answer:
          "Rudresh 提供 {count} 种形式：{list}。课程可在线或现场进行，每门课程都源自真实的生产级客户项目，而非演示示例。",
      },
      {
        question: "课程时长是多少？",
        answer: "{count} 门核心课程的时长为 {min} 至 {max} 小时：{list}。",
      },
      {
        question: "如何为团队或校园预订培训？",
        answer:
          "请发送培训咨询邮件，或通过联系页面告知受众、目标和期望的形式。Rudresh 会为您的团队推荐合适的课程结构和模块。",
      },
    ],
  },

  roles: {
    contact: "联系我",
    seeCaseStudies: "查看案例研究",
    proofEyebrow: "实证",
    workHeading: "用作品说话",
    stackEyebrow: "技术栈",
    stackHeading: "我使用的技术",
    whereEyebrow: "地区",
    whereHeading: "与美国、英国、欧洲和中国的团队合作",
    whereDescription:
      "客户项目已交付至上述地区，我在印度斋浦尔远程办公，使用 IST (UTC+5:30) 时区。",
    credentialsEyebrow: "资质",
    credentialsHeading: "可验证的认证",
    verify: "验证证书",
    alsoTeach: "我也教授这方面的内容：请查看{course}课程。",
    faqEyebrow: "招聘常见问题",
    faqTitle: "聘请 {role}",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "聘请 Forward Deployed Engineer",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza 在{location}以这种方式工作：深入客户团队，从第一次沟通一直到上线生产，构建 GenAI 智能体、全栈产品和云平台。客户项目涵盖美国、英国、欧洲和中国。",
      leadQuestion: "什么是 Forward Deployed Engineer？",
      leadAnswer:
        "{definition} Rudresh Oza 会与用户一起界定问题，构建并集成软件，并全程跟进到生产上线。",
    },
    genai: {
      label: "GenAI 开发者",
      eyebrow: "聘请 GenAI 开发者",
      title: "GenAI 开发者",
      occupation: "生成式 AI 开发者",
      intro:
        "Rudresh Oza 使用 LangChain 和 LangGraph 构建生成式 AI 智能体：可调用工具，具备记忆、检查点状态、结构化输出和可追踪的执行过程。在{location}与美国、英国、欧洲和中国的团队合作。",
      leadQuestion: "Rudresh Oza 作为 GenAI 开发者构建什么？",
      leadAnswer:
        "使用 LangChain 和 LangGraph 构建可调用工具的智能体，具备记忆、检查点状态、结构化输出和可追踪的执行过程。示例：{examples}。",
    },
    fullstack: {
      label: "全栈开发者",
      eyebrow: "聘请全栈开发者",
      title: "全栈开发者",
      occupation: "全栈开发者",
      intro:
        "Rudresh Oza 是一名拥有 {years} 年经验的全栈开发者：React 和 Next.js 界面、Node.js 和 FastAPI 服务，以及 Azure 和 AWS 云平台。工作内容包括服务 {clients}+ 家客户的转账与分摊功能、分析仪表盘和 AI 功能。在{location}远程办公，与美国、英国、欧洲和中国的团队合作。",
      leadQuestion: "Rudresh Oza 作为全栈开发者构建什么？",
      leadAnswer:
        "React 和 Next.js 界面、Node.js 和 FastAPI 服务，以及 Azure 和 AWS 云平台。示例：{examples}。",
    },
    regionQuestion: "Rudresh Oza 是否与美国、英国、欧洲和中国的团队合作？",
    regionAnswer:
      "是的。客户项目涵盖{countries}，并且{availability}。Rudresh 常驻{location}，使用{timezone}时区。",
    projectsQuestion: "哪些项目体现了{occupation}方面的工作？",
    projectsAnswer:
      "{examples}。每个项目都有案例研究，介绍架构及 Rudresh 的贡献。",
    hireQuestion: "如何聘请 Rudresh Oza 担任{occupation}？",
    hireAnswer:
      "发邮件至 {email}，使用联系页面，或通过 LinkedIn 发消息。若能说明岗位或项目、时间安排和团队规模，Rudresh 可以更具体地回复。",
  },

  testimonials: {
    heading: "客户评价",
    carousel: "客户评价",
    slide: "第 {n} 条评价，共 {total} 条",
    show: "显示第 {n} 条评价，共 {total} 条",
    previous: "上一条评价",
    next: "下一条评价",
    showing: "正在显示第 {n} 条评价，共 {total} 条",
    quotesNotice: "评价保留撰写时的原文语言（英文），不做翻译。",
  },

  share: {
    site: "分享本站",
    app: "分享 {app}",
    shareOn: "分享到",
    copied: "链接已复制。请粘贴到 {target} 聊天中。",
    copyManually: "请复制此链接：{url}",
  },

  errors: {
    notFoundTitle: "页面未找到",
    notFoundBody: "您访问的页面不存在或已被移动。",
    goHome: "返回首页",
    errorTitle: "此页面无法加载",
    errorBody: "我们这边出了点问题。您可以刷新页面，或返回首页。",
    tryAgain: "重试",
  },

  seo: {
    siteDescription:
      "Rudresh Oza 是常驻印度斋浦尔的 Forward Deployed Engineer (FDE)，专注全栈应用、Azure 和 AWS 云平台以及生成式 AI 智能体系统。",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE)，云与 GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer 与 GenAI 开发者",
        description:
          "聘请 Rudresh Oza：常驻印度斋浦尔的 Forward Deployed Engineer，为远程团队构建 GenAI 智能体、全栈应用以及 AWS 和 Azure 云平台。",
      },
      "/about": {
        title: "关于 Rudresh Oza — 全栈、云与 GenAI 工程师",
        description:
          "认识 Rudresh Oza：具备产品思维的 Forward Deployed Engineer，常驻印度斋浦尔，{years} 年经验，构建 Web 应用、云平台和 AI 产品。",
      },
      "/projects": {
        title: "项目与案例研究：GenAI、云、Web | Rudresh Oza",
        description:
          "Rudresh Oza 的案例研究：面向音乐行业的 AI 智能体、供应链数字孪生、预订平台、搭载端侧机器学习的移动应用，以及 Next.js 网站。",
      },
      "/training": {
        title: "GenAI、全栈与 Databricks 培训 | Rudresh Oza",
        description:
          "Rudresh Oza 提供企业培训和在线课程：GenAI、全栈、后端、云、Databricks 以及 Forward Deployed Engineering，常驻印度斋浦尔。",
      },
      "/contact": {
        title: "联系与聘请 Rudresh Oza — 印度远程开发者",
        description:
          "联系 Rudresh Oza：聘请远程 GenAI、全栈或云开发者，预订企业培训，或洽谈 Forward Deployed Engineer 岗位。",
      },
      "/forward-deployed-engineer": {
        title: "聘请 Forward Deployed Engineer (FDE) | Rudresh Oza",
        description:
          "聘请 Rudresh Oza：常驻印度斋浦尔的 Forward Deployed Engineer，为美国、英国、欧洲和中国的团队构建 GenAI 智能体和云平台。",
      },
      "/genai-developer": {
        title: "聘请 GenAI 开发者：LangGraph 智能体 | Rudresh Oza",
        description:
          "聘请 Rudresh Oza：GenAI 开发者，使用 LangChain 和 LangGraph 构建带 RAG 与追踪的智能体，与美国、英国、欧洲和中国的团队合作。",
      },
      "/full-stack-developer": {
        title: "聘请全栈开发者：React 与 Node | Rudresh Oza",
        description:
          "聘请 Rudresh Oza：全栈开发者，精通 React、Next.js、Node.js、FastAPI、AWS 和 Azure，远程服务美国、英国、欧洲和中国的团队。",
      },
    },
  },
};
