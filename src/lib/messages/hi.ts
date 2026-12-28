import type { Messages } from "./en";

export const hi: Messages = {
  site: {
    availability: "अंतरराष्ट्रीय रिमोट अवसरों के लिए उपलब्ध",
    location: "जयपुर, भारत",
    countries: {
      US: "अमेरिका",
      CA: "कनाडा",
      UK: "यूनाइटेड किंगडम",
      DE: "जर्मनी",
      CH: "स्विट्ज़रलैंड",
      SE: "स्वीडन",
      CN: "चीन",
      AU: "ऑस्ट्रेलिया",
      SG: "सिंगापुर",
      NZ: "न्यूज़ीलैंड",
      IN: "भारत",
    },
    regions: {
      "United States": "अमेरिका",
      Canada: "कनाडा",
      "United Kingdom": "यूनाइटेड किंगडम",
      Europe: "यूरोप",
      China: "चीन",
      "Asia-Pacific": "एशिया-प्रशांत",
      India: "भारत",
    },
  },

  nav: {
    "/": {
      label: "होम",
      summary: "Forward Deployed Engineer · क्लाउड और GenAI",
    },
    "/about": { label: "परिचय", summary: "काम के पीछे का इंजीनियर" },
    "/expertise": { label: "विशेषज्ञता", summary: "पूरे स्टैक में कौशल" },
    "/experience": {
      label: "अनुभव",
      summary: "{years} वर्षों की इंजीनियरिंग भूमिकाएँ",
    },
    "/projects": {
      label: "प्रोजेक्ट",
      summary: "केस स्टडी और लाइव क्लाइंट कार्य",
    },
    "/snugbox": {
      label: "Snugbox",
      summary: "लिंक सहेजने वाला मेरा Android ऐप",
    },
    "/split-money": {
      label: "Split Money",
      summary: "यात्रा का खर्च बाँटने वाला मेरा Android ऐप",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "रिज़्यूमे बिल्डर और टेम्पलेट्स",
    },
    "/certifications": {
      label: "प्रमाणपत्र",
      summary: "सत्यापित प्रमाणपत्र",
    },
    "/training": { label: "प्रशिक्षण", summary: "मेरे पढ़ाए जाने वाले कोर्स" },
    "/contact": { label: "संपर्क", summary: "बातचीत शुरू करें" },
    "/accessibility": {
      label: "सुगम्यता",
      summary: "पढ़ने की प्राथमिकताएँ और वक्तव्य",
    },
    "/account": {
      label: "खाता",
      summary: "आपकी प्रोफ़ाइल और सहेजे गए रिज़्यूमे",
    },
  },

  chrome: {
    skipToContent: "मुख्य सामग्री पर जाएँ",
    homeLabel: "Rudresh Oza होम",
    letsTalk: "बात करें",
    search: "खोजें",
    searchSite: "साइट में खोजें",
    downloadResume: "रिज़्यूमे डाउनलोड करें",
    downloadResumePdf: "रिज़्यूमे डाउनलोड करें (PDF)",
    emailRudresh: "Rudresh को ईमेल करें",
    backToTop: "ऊपर जाएँ",
    hire: "हायर करें:",
    hireByRole: "भूमिका के अनुसार हायर करें",
    otherRoles: "अन्य भूमिकाएँ",
    also: "साथ ही:",
    madeWith: "प्यार से बनाया गया",
    love: "प्यार",
    inIndia: "भारत में",
    footerTagline:
      "सोच-समझकर बनाए गए सॉफ़्टवेयर, बुद्धिमान सिस्टम और स्केलेबल डिजिटल प्रोडक्ट।",
    mainNavigation: "मुख्य नेविगेशन",
    mobileNavigation: "मोबाइल नेविगेशन",
    menu: "मेन्यू",
    openMenu: "मेन्यू खोलें",
    closeMenu: "मेन्यू बंद करें",
    previewTitle: "{page} पूर्वावलोकन",
    youAreHere: "आप यहाँ हैं",
    switchToLight: "लाइट मोड चालू करें",
    switchToDark: "डार्क मोड चालू करें",
    language: "भाषा",
    languageMenu: "भाषा चुनें",
    currentLanguage: "वर्तमान भाषा: {language}",
    englishOnlyNotice:
      "इस पेज की विस्तृत सामग्री केवल अंग्रेज़ी में उपलब्ध है।",
    opensInNewTab: "(नए टैब में खुलता है)",
    translationNote: "AI की सहायता से अनूदित। मूल संस्करण अंग्रेज़ी का है।",
    googleTranslate: "और भाषाएँ (Google Translate)",
    googleTranslateNote:
      "Google द्वारा मशीन अनुवाद। इसमें गलतियाँ हो सकती हैं, और पेज Google की अनुवाद सेवा पर खुलता है।",
  },

  palette: {
    placeholder: "पेज, प्रोजेक्ट, कोर्स, प्रमाणपत्र खोजें…",
    empty: "कोई परिणाम नहीं मिला। “GenAI”, “Databricks” या “संपर्क” आज़माएँ।",
    groups: {
      MostLoving: "सबसे पसंदीदा प्रोडक्ट",
      Pages: "पेज",
      Projects: "प्रोजेक्ट",
      Courses: "कोर्स",
      Certifications: "प्रमाणपत्र",
      Actions: "क्रियाएँ",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "{role} हायर करें",
    toggleTheme: "थीम बदलें",
    copyEmail: "ईमेल कॉपी करें",
    copied: "{email} कॉपी हो गया",
    emailIs: "ईमेल: {email}",
    opensInNewTab: "नए टैब में खुलता है",
    navigate: "चुनें",
    open: "खोलें",
    close: "बंद करें",
    signIn: "Google से साइन इन करें",
    signOut: "साइन आउट करें",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "GenAI एजेंट, ऐप और क्लाउड प्लेटफ़ॉर्म बनाते हुए",
    description:
      "मैं क्लाइंट टीमों के भीतर रहकर काम करता हूँ, पहली बातचीत से प्रोडक्शन तक: आज फ्रीलांस AI सप्लाई चेन समाधान, और इससे पहले Anchor के बुकिंग प्लेटफ़ॉर्म के लिए ट्रांसफ़र और स्प्लिट, जिसका उपयोग {clients}+ क्लाइंट करते हैं",
    exploreWork: "मेरा काम देखें",
    highlights: "पेशेवर उपलब्धियाँ",
    portraitAlt: "Rudresh Oza",
    facts: [
      { label: "पेशेवर इंजीनियरिंग के वर्ष", context: "2020 से" },
      {
        label: "ट्रांसफ़र और स्प्लिट से जुड़े क्लाइंट",
        context: "फुल-स्टैक · Anchor",
      },
      {
        label: "छह महीनों में रिडेम्पशन ट्रांज़ैक्शन",
        context: "प्रोडक्ट पर प्रभाव",
      },
      {
        label: "ट्रांसफ़र और स्प्लिट ट्रांज़ैक्शन में तेज़ी",
        context: "परफ़ॉर्मेंस",
      },
      {
        label: "फुल-स्टैक और GenAI में प्रशिक्षित विद्यार्थी",
        context: "प्रशिक्षण · 5 वर्ष",
      },
    ],
  },

  work: {
    selectedHeading: "चुनिंदा कार्य",
    selectedDescription:
      "{count} प्रोजेक्ट में से तीन, हर एक अपने आर्किटेक्चर और चलने वाले रिक्वेस्ट फ़्लो के साथ",
    viewAll: "सभी प्रोजेक्ट देखें ({count})",
    galleryHeading: "प्रोजेक्ट और केस स्टडी",
    galleryDescription:
      "{count} प्रोजेक्ट, जिनके क्लाइंट में {clients} शामिल हैं",
    caseStudies: "केस स्टडी",
    liveProducts: "लाइव प्रोडक्ट",
    categoriesLabel: "प्रोजेक्ट श्रेणियाँ",
    categories: {
      All: "सभी",
      "Full Stack": "फुल-स्टैक",
      Mobile: "मोबाइल",
      Web: "वेब",
      Cloud: "क्लाउड",
      GenAI: "GenAI",
      "Data Engineering": "डेटा इंजीनियरिंग",
    },
    categoryCard: {
      GenAI: "जनरेटिव AI",
      Cloud: "क्लाउड और इंजीनियरिंग",
    },
    projectOne: "{count} प्रोजेक्ट",
    projectMany: "{count} प्रोजेक्ट",
    inCategory: "{category} में",
    moreTech: "और तकनीकें",
    client: "क्लाइंट",
    requestFlow: "{title}: रिक्वेस्ट फ़्लो",
    exploreCaseStudy: "केस स्टडी देखें",
    exploreCaseStudyAria: "केस स्टडी देखें: {title}",
    caseStudy: "केस स्टडी",
    live: "लाइव",
    liveAria: "{title} के लिए {label} (नए टैब में खुलता है)",
    companyWebsites: "कंपनी वेबसाइट",
    empty: "इस श्रेणी में अभी कोई प्रोजेक्ट नहीं है।",
    showAll: "सभी प्रोजेक्ट दिखाएँ",
    illustrative: "उदाहरणात्मक आर्किटेक्चर",
    layersHeading: "वे लेयर जिनमें मैं काम करता हूँ",
    layersHint: "किसी लेयर को चुनें और देखें कि मैं वहाँ क्या करता हूँ",
    layersLabel: "इंजीनियरिंग लेयर",
    layersLine1: "एक सिस्टम।",
    layersLine2: "अनेक संभावनाएँ।",
    layersCaption: "फुल-स्टैक · क्लाउड · AI · डेटा",
  },

  globe: {
    heading: "ग्यारह देशों में क्लाइंट",
    description:
      "भारत के नौ शहर शामिल हैं। किसी स्थान को चुनें, ग्लोब उसी की ओर घूम जाएगा।",
    earthAlt: "महाद्वीपों के साथ पृथ्वी",
    countriesLabel: "क्लाइंट देश",
    canvasLabel: "क्लाइंट देशों के मार्कर के साथ पृथ्वी; {country} चुना गया",
    pause: "ग्लोब का घूमना रोकें",
    resume: "ग्लोब का घूमना फिर शुरू करें",
    credit: "पृथ्वी की छवियाँ: NASA Earth Observatory",
  },

  collab: {
    description:
      "{location} में स्थित, {timezone} पर, ग्यारह देशों के क्लाइंट के साथ। कोई भूमिका, प्रोजेक्ट ब्रीफ़ या सवाल भेजें।",
    contact: "मुझसे संपर्क करें",
    downloadResume: "रिज़्यूमे डाउनलोड करें",
    linkedin: "LinkedIn पर जुड़ें",
  },

  about: {
    howIWork: "मेरे काम करने का तरीका",
    hireAs:
      "मुझे अमेरिका, यूके, यूरोप और चीन की टीमों के लिए {fde}, {genai} या {fullstack} के रूप में हायर करें।",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "GenAI डेवलपर",
      fullstack: "फुल-स्टैक डेवलपर",
    },
    paragraph1:
      "मैं Rudresh हूँ, एक सॉफ़्टवेयर इंजीनियर, जिसके पास वेब एप्लिकेशन, एंटरप्राइज़ सॉफ़्टवेयर, क्लाउड-आधारित प्लेटफ़ॉर्म और AI-संचालित समाधान बनाने का {years} वर्षों का अनुभव है।",
    paragraph2:
      "मेरा काम इंजीनियरिंग के पूरे जीवनचक्र में फैला है—इंटरफ़ेस और बैकएंड सेवाएँ डिज़ाइन करने से लेकर AI वर्कफ़्लो विकसित करने और प्रोडक्शन की विश्वसनीयता सुधारने तक।",
    paragraph3:
      "मुझे जटिल समस्याएँ सुलझाना, आसानी से सँभाले जा सकने वाले आर्किटेक्चर बनाना और बिखरी हुई टीमों के साथ मिलकर ऐसे प्रोडक्ट देना पसंद है जो असली कारोबारी मूल्य रचते हैं।",
    moreAboutMe: "मेरे बारे में और जानें",
    principles: [
      {
        title: "डिज़ाइन से ही स्केलेबल",
        text: "ऐसे सिस्टम बनाना जो कारोबार की ज़रूरतों के साथ आगे बढ़ सकें।",
      },
      {
        title: "उद्देश्य के साथ AI",
        text: "व्यावहारिक समस्याएँ सुलझाने के लिए भाषा मॉडल और एजेंटिक वर्कफ़्लो का उपयोग।",
      },
      {
        title: "प्रोडक्शन में भरोसेमंद",
        text: "ऑब्ज़र्वेबिलिटी, परफ़ॉर्मेंस और संचालन की विश्वसनीयता को प्राथमिकता।",
      },
      {
        title: "कोड से आगे की ज़िम्मेदारी",
        text: "आर्किटेक्चर, इम्प्लीमेंटेशन, डिप्लॉयमेंट और सुधार, हर चरण में योगदान।",
      },
    ],
    eyebrow: "कोड के पीछे का इंसान",
    title: "प्रोडक्ट की सोच के साथ इंजीनियरिंग।",
    description:
      "सोच-समझकर बना आर्किटेक्चर, व्यावहारिक AI, और पहले विचार से प्रोडक्शन तक की ज़िम्मेदारी।",
    figure: "चित्र 01 — पोर्ट्रेट",
    illustrated: "चित्रित",
    portraitAlt: "Rudresh Oza का चित्रित पोर्ट्रेट",
    hubYears: "{years} वर्ष",
    hubCaption: "क्लाउड और GenAI",
    philosophyEyebrow: "इंजीनियरिंग दर्शन",
    philosophyHeading: "सरलता। स्केल। प्रभाव।",
    philosophy: [
      {
        title: "जटिलता से पहले आर्किटेक्चर",
        text: "एब्स्ट्रैक्शन का सही स्तर चुनना और रखरखाव को ध्यान में रखकर डिज़ाइन करना।",
      },
      {
        title: "फ़ीचर के रूप में परफ़ॉर्मेंस",
        text: "कुशल API, डेटा एक्सेस और रेंडरिंग के साथ तेज़ प्रतिक्रिया देने वाले एप्लिकेशन बनाना।",
      },
      {
        title: "बुद्धिमान सिस्टम, व्यावहारिक नतीजे",
        text: "AI तभी जोड़ना जब वह किसी सार्थक कारोबारी समस्या को हल करे।",
      },
      {
        title: "शुरुआत से प्रोडक्शन तक ज़िम्मेदारी",
        text: "गुणवत्ता, टेस्टिंग, ऑब्ज़र्वेबिलिटी, डिप्लॉयमेंट और निरंतर सुधार की परवाह।",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "करियर",
      title: "सॉफ़्टवेयर बनाने और उसे आगे बढ़ाने का अनुभव।",
      description:
        "{years} वर्षों की इंजीनियरिंग ज़िम्मेदारी और {students}+ प्रशिक्षित विद्यार्थी—ग्राहकों के सामने आने वाले वेब अनुभवों से लेकर क्लाउड प्लेटफ़ॉर्म और बुद्धिमान एजेंट तक। {definition}",
    },
    certifications: {
      eyebrow: "प्रमाणपत्र",
      title: "क्लाउड, डेटा और AI में प्रमाणित।",
      description:
        "उद्योग प्रमाणपत्र जो व्यावहारिक इंजीनियरिंग कार्य का समर्थन करते हैं—हर एक को उसके जारीकर्ता से सत्यापित किया जा सकता है।",
    },
    training: {
      eyebrow: "प्रशिक्षण और मार्गदर्शन",
      title: "जो प्रोडक्शन में बनाता हूँ, वही सिखाता हूँ।",
      description:
        "फुल-स्टैक वेब डेवलपमेंट और जनरेटिव AI में {trainingYears} वर्षों में {students}+ विद्यार्थियों और पेशेवरों को प्रशिक्षित किया गया है, जिसमें बैकएंड और डेटाबेस डिज़ाइन, क्लाउड इन्फ्रास्ट्रक्चर, Databricks और Forward Deployed Engineering के समर्पित ट्रैक भी हैं।",
    },
    accessibility: {
      eyebrow: "सुगम्यता",
      title: "इस साइट को अपने ढंग से पढ़ें।",
      description:
        "टेक्स्ट का आकार, कंट्रास्ट, मोशन और फ़ॉन्ट बदलें। बदलाव हर पेज पर तुरंत लागू होते हैं और इसी डिवाइस पर रहते हैं।",
    },
  },

  a11y: {
    displayHeading: "डिस्प्ले सेटिंग",
    savedNote: "केवल इसी ब्राउज़र में सहेजा गया; कुछ भी कहीं नहीं भेजा जाता।",
    textSize: "टेक्स्ट का आकार",
    sizes: { default: "सामान्य", large: "बड़ा", larger: "और बड़ा" },
    settings: {
      reduceMotion: {
        label: "मोशन कम करें",
        description:
          "घूमता ग्लोब, स्क्रॉल से बनती रेखाएँ, चलती कार, होवर पर उठने वाले एलिमेंट और थीम रिवील बंद हो जाते हैं।",
      },
      highContrast: {
        label: "हाई कंट्रास्ट",
        description:
          "लाइट और डार्क दोनों थीम में गहरा टेक्स्ट, मज़बूत बॉर्डर और ठोस सतहें।",
      },
      readableFont: {
        label: "पढ़ने में आसान फ़ॉन्ट",
        description:
          "कम दृष्टि वाले पाठकों के लिए बनाए गए Atkinson Hyperlegible पर स्विच करता है, साथ में खुली स्पेसिंग।",
      },
      underlineLinks: {
        label: "लिंक रेखांकित करें",
        description:
          "चलते टेक्स्ट में लिंक को रेखांकित करता है ताकि वे केवल रंग पर निर्भर न रहें।",
      },
    },
    deviceMotion:
      "आपका डिवाइस पहले से ही कम मोशन माँगता है, इसलिए यह चालू रहता है।",
    reset: "डिफ़ॉल्ट पर लौटें",
    savedStatus: "इस डिवाइस पर सहेजा गया।",
    resetStatus: "सेटिंग डिफ़ॉल्ट पर लौट आईं।",
    statementEyebrow: "सुगम्यता वक्तव्य",
    statementHeading: "साइट पहले से क्या करती है।",
    features: [
      {
        title: "कीबोर्ड नेविगेशन",
        detail:
          "लिंक, बटन और कंट्रोल Tab से पहुँचे जा सकते हैं और उन पर फ़ोकस की रूपरेखा साफ़ दिखती है।",
      },
      {
        title: "कमांड पैलेट",
        detail:
          "किसी भी पेज, प्रोजेक्ट, कोर्स या प्रमाणपत्र को खोजने और वहाँ जाने के लिए ⌘K या Ctrl+K दबाएँ।",
      },
      {
        title: "आपकी मोशन सेटिंग",
        detail:
          "अगर आपका डिवाइस कम मोशन माँगता है, तो यहाँ कुछ बदले बिना ही एनिमेशन रुक जाते हैं।",
      },
      {
        title: "शांत सजावट",
        detail:
          "सजावटी रेखाएँ, डायग्राम और आइकन स्क्रीन रीडर से छिपे रहते हैं, और केवल आइकन वाले बटनों पर लेबल होते हैं।",
      },
      {
        title: "लाइट और डार्क थीम",
        detail:
          "हेडर या कमांड पैलेट से थीम बदलें; आपकी पसंद इसी डिवाइस पर याद रखी जाती है।",
      },
      {
        title: "स्किप लिंक",
        detail:
          "Tab दबाने पर पहला पड़ाव एक लिंक होता है जो हेडर को छोड़कर सीधे मुख्य सामग्री पर ले जाता है।",
      },
      {
        title: "भाषाएँ",
        detail:
          "साइट {count} भाषाओं में उपलब्ध है, जिन्हें हेडर या फ़ुटर से बदला जा सकता है। हर पेज अपनी भाषा घोषित करता है ताकि स्क्रीन रीडर सही उच्चारण करें, और अनूदित पेज पर केवल-अंग्रेज़ी सामग्री अंग्रेज़ी के रूप में चिह्नित होती है।",
      },
    ],
    feedback:
      "कुछ इस्तेमाल करने में मुश्किल लगी? {link}, उस पर ज़रूर ध्यान दिया जाएगा।",
    feedbackLink: "{email} पर ईमेल करें",
    feedbackSubject: "सुगम्यता पर प्रतिक्रिया",
  },

  experienceExtras: {
    education: "शिक्षा",
    degree: "बैचलर ऑफ़ टेक्नोलॉजी · कंप्यूटर साइंस",
    trainingEyebrow: "प्रशिक्षण और मार्गदर्शन",
    studentsTrained: "प्रशिक्षित विद्यार्थी",
    viewTraining: "प्रशिक्षण और कोर्स देखें",
  },

  contact: {
    eyebrow: "संपर्क करें",
    title: "आइए, कुछ सार्थक बनाएँ।",
    description:
      "फुल-स्टैक इंजीनियरिंग, क्लाउड प्लेटफ़ॉर्म, जनरेटिव AI या डेटा सिस्टम से जुड़ा कोई अवसर है? जुड़कर खुशी होगी।",
    heading: "बातचीत एक अच्छी शुरुआत है।",
    intro:
      "मुझे ऐसी अंतरराष्ट्रीय रिमोट टीमों में रुचि है जो इंजीनियरिंग की गुणवत्ता, ज़िम्मेदारी, सहयोग और निरंतर सीखने को महत्व देती हैं।",
    downloadResume: "रिज़्यूमे डाउनलोड करें",
    nameLabel: "नाम",
    namePlaceholder: "आपका नाम",
    emailLabel: "कार्यालय का ईमेल",
    emailPlaceholder: "you@company.com",
    subjectLabel: "विषय",
    subjectPlaceholder: "साथ मिलकर कुछ बनाने का अवसर",
    messageLabel: "संदेश",
    messagePlaceholder: "अपनी टीम या प्रोजेक्ट के बारे में बताएँ…",
    errorName: "कृपया अपना नाम दर्ज करें।",
    errorEmail: "कृपया एक मान्य ईमेल पता दर्ज करें।",
    errorSubject: "कृपया विषय दर्ज करें।",
    errorMessage: "कृपया अपना संदेश दर्ज करें।",
    signIn: "Google से साइन इन करें",
    signInPrompt: "ताकि आपका नाम और ईमेल अपने आप भर जाए।",
    draftNote:
      "आपके ईमेल ऐप में एक ड्राफ़्ट खुलता है। संदेश तभी जाता है जब आप ईमेल भेजते हैं।",
    submit: "ईमेल ड्राफ़्ट खोलें",
    submitting: "ड्राफ़्ट खुल रहा है…",
    draftReady:
      "आपका ईमेल ड्राफ़्ट तैयार है। संदेश पूरा करने के लिए इसे अपने ईमेल ऐप से भेजें।",
    draftFailed: "आपका ईमेल ऐप नहीं खुल सका। कृपया सीधे {email} पर ईमेल करें।",
  },

  faq: {
    eyebrow: "सवाल",
    title: "अक्सर पूछे जाने वाले सवाल",
    fdeDefinition:
      "Forward Deployed Engineer (FDE) ऐसा सॉफ़्टवेयर इंजीनियर होता है जो सीधे क्लाइंट की टीम के भीतर काम करके किसी प्रोडक्ट या AI प्लेटफ़ॉर्म को उस क्लाइंट के लिए काम करने वाले समाधान में बदलता है।",
    certificationItem: "{name} ({issuer})",
    courseHours: "{title} ({hours} घंटे)",
    about: [
      {
        question: "Forward Deployed Engineer क्या होता है?",
        answer:
          "{definition} FDE उपयोगकर्ताओं के साथ समस्या का दायरा तय करता है, सॉफ़्टवेयर बनाता और जोड़ता है, और प्रोडक्शन रोलआउट तक साथ रहता है; इसमें फुल-स्टैक, क्लाउड और ग्राहक-संपर्क वाले कौशल एक साथ काम आते हैं।",
      },
      {
        question: "Rudresh Oza क्या काम करते हैं?",
        answer:
          "{name}, {location} में {role} हैं। वे {clients} जैसे क्लाइंट के लिए LangChain और LangGraph से जनरेटिव AI एजेंट, React, Node.js और FastAPI से फुल-स्टैक वेब ऐप, और AWS व Azure पर क्लाउड प्लेटफ़ॉर्म बनाते हैं।",
      },
      {
        question: "Rudresh Oza के पास कितना अनुभव है?",
        answer:
          "{name} के पास {year} से {years} वर्षों का पेशेवर सॉफ़्टवेयर इंजीनियरिंग अनुभव है, जो HornBlower Encore Studio, RevDau Industries, Celebal Technologies और फ्रीलांसर के रूप में रहा है। इसके साथ उन्होंने {trainingYears} वर्षों में {students}+ विद्यार्थियों और पेशेवरों को प्रशिक्षित किया है।",
      },
      {
        question: "Rudresh Oza के पास कौन-से प्रमाणपत्र हैं?",
        answer: "{name} के पास {count} सत्यापन-योग्य प्रमाणपत्र हैं: {list}।",
      },
    ],
    contact: [
      {
        question: "क्या Rudresh Oza रिमोट काम के लिए उपलब्ध हैं?",
        answer:
          "जी हाँ। {name} अंतरराष्ट्रीय रिमोट अवसरों के लिए खुले हैं और {timezone} पर {location} से काम करते हैं। उन्होंने ग्यारह देशों के क्लाइंट के लिए काम किया है और जयपुर में ऑन-साइट भी उपलब्ध हैं।",
      },
      {
        question: "मैं Rudresh Oza से किस बारे में संपर्क कर सकता हूँ?",
        answer:
          "अंतरराष्ट्रीय टीमों के साथ Forward Deployed Engineer भूमिकाएँ, GenAI एजेंट और RAG प्रोजेक्ट, फुल-स्टैक वेब और मोबाइल ऐप, AWS और Azure क्लाउड प्लेटफ़ॉर्म, Databricks डेटा इंजीनियरिंग, और कॉर्पोरेट या कैंपस प्रशिक्षण।",
      },
      {
        question: "Rudresh Oza से संपर्क कैसे करें?",
        answer:
          "{email} पर ईमेल करें, इसी पेज के संपर्क फ़ॉर्म का उपयोग करें (यह आपके ईमेल ऐप में ड्राफ़्ट खोलता है), या LinkedIn पर संदेश भेजें। भूमिका या प्रोजेक्ट, समयसीमा और टीम का आकार बताने से वे ठोस जवाब दे पाते हैं।",
      },
    ],
    training: [
      {
        question: "Rudresh Oza किन फ़ॉर्मेट में प्रशिक्षण देते हैं?",
        answer:
          "Rudresh {count} फ़ॉर्मेट में प्रशिक्षण देते हैं: {list}। कोर्स ऑनलाइन या ऑन-साइट चलते हैं, और हर कोर्स डेमो के बजाय प्रोडक्शन क्लाइंट कार्य पर आधारित है।",
      },
      {
        question: "कोर्स कितने लंबे होते हैं?",
        answer: "{count} मुख्य कोर्स {min} से {max} घंटे के होते हैं: {list}।",
      },
      {
        question: "किसी टीम या कैंपस के लिए प्रशिक्षण कैसे बुक करें?",
        answer:
          "प्रशिक्षण पूछताछ ईमेल करें या संपर्क पेज पर अपने श्रोता, लक्ष्य और पसंदीदा फ़ॉर्मेट के साथ लिखें। Rudresh आपके समूह के लिए सही कोर्स संरचना और मॉड्यूल सुझाएँगे।",
      },
    ],
  },

  roles: {
    contact: "मुझसे संपर्क करें",
    seeCaseStudies: "केस स्टडी देखें",
    proofEyebrow: "प्रमाण",
    workHeading: "काम जो खुद बोलता है",
    stackEyebrow: "स्टैक",
    stackHeading: "मैं किन चीज़ों से बनाता हूँ",
    whereEyebrow: "कहाँ",
    whereHeading: "अमेरिका, यूके, यूरोप और चीन की टीमों के साथ काम",
    whereDescription:
      "क्लाइंट कार्य इन सभी क्षेत्रों में पूरा किया गया है, और मैं जयपुर, भारत से IST (UTC+5:30) पर रिमोट काम करता हूँ।",
    credentialsEyebrow: "प्रमाणपत्र",
    credentialsHeading: "सत्यापित प्रमाणपत्र",
    verify: "प्रमाणपत्र सत्यापित करें",
    alsoTeach: "मैं इसे पढ़ाता भी हूँ: {course} कोर्स देखें।",
    faqEyebrow: "हायरिंग के सवाल",
    faqTitle: "{role} हायर करना",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Forward Deployed Engineer हायर करें",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer (FDE)",
      intro:
        "{definition} Rudresh Oza इसी तरह {location} से काम करते हैं: क्लाइंट की टीम के भीतर, पहली बातचीत से प्रोडक्शन तक, GenAI एजेंट, फुल-स्टैक प्रोडक्ट और क्लाउड प्लेटफ़ॉर्म बनाते हुए। क्लाइंट कार्य अमेरिका, यूनाइटेड किंगडम, यूरोप और चीन तक फैला है।",
      leadQuestion: "Forward Deployed Engineer क्या होता है?",
      leadAnswer:
        "{definition} Rudresh Oza उपयोगकर्ताओं के साथ समस्या का दायरा तय करते हैं, सॉफ़्टवेयर बनाते और जोड़ते हैं, और प्रोडक्शन रोलआउट तक साथ रहते हैं।",
    },
    genai: {
      label: "GenAI डेवलपर",
      eyebrow: "GenAI डेवलपर हायर करें",
      title: "GenAI डेवलपर",
      occupation: "जनरेटिव AI डेवलपर",
      intro:
        "Rudresh Oza LangChain और LangGraph से जनरेटिव AI एजेंट बनाते हैं: टूल से जुड़े एजेंट, जिनमें मेमोरी, चेकपॉइंट की गई स्टेट, स्ट्रक्चर्ड आउटपुट और ट्रेस किया गया एक्ज़ीक्यूशन होता है। वे {location} से अमेरिका, यूनाइटेड किंगडम, यूरोप और चीन की टीमों के साथ काम करते हैं।",
      leadQuestion: "GenAI डेवलपर के रूप में Rudresh Oza क्या बनाते हैं?",
      leadAnswer:
        "LangChain और LangGraph से टूल से जुड़े एजेंट, जिनमें मेमोरी, चेकपॉइंट की गई स्टेट, स्ट्रक्चर्ड आउटपुट और ट्रेस किया गया एक्ज़ीक्यूशन होता है। उदाहरण: {examples}।",
    },
    fullstack: {
      label: "फुल-स्टैक डेवलपर",
      eyebrow: "फुल-स्टैक डेवलपर हायर करें",
      title: "फुल-स्टैक डेवलपर",
      occupation: "फुल-स्टैक डेवलपर",
      intro:
        "Rudresh Oza {years} वर्षों के अनुभव वाले फुल-स्टैक डेवलपर हैं: React और Next.js इंटरफ़ेस, Node.js और FastAPI सेवाएँ, और Azure व AWS क्लाउड प्लेटफ़ॉर्म। उनके काम में {clients}+ क्लाइंट के लिए ट्रांसफ़र और स्प्लिट, विश्लेषणात्मक डैशबोर्ड और AI फ़ीचर शामिल हैं। वे {location} से अमेरिका, यूनाइटेड किंगडम, यूरोप और चीन की टीमों के साथ रिमोट काम करते हैं।",
      leadQuestion: "फुल-स्टैक डेवलपर के रूप में Rudresh Oza क्या बनाते हैं?",
      leadAnswer:
        "React और Next.js इंटरफ़ेस, Node.js और FastAPI सेवाएँ, और Azure व AWS क्लाउड प्लेटफ़ॉर्म। उदाहरण: {examples}।",
    },
    regionQuestion:
      "क्या Rudresh Oza अमेरिका, यूके, यूरोप और चीन की टीमों के साथ काम करते हैं?",
    regionAnswer:
      "जी हाँ। क्लाइंट कार्य {countries} में फैला है, और वे {availability} हैं। वे {timezone} पर {location} में रहते हैं।",
    projectsQuestion:
      "कौन-से प्रोजेक्ट उनके {occupation} के काम को दिखाते हैं?",
    projectsAnswer:
      "{examples}। हर एक की केस स्टडी में आर्किटेक्चर और उनके योगदान का ब्योरा है।",
    hireQuestion: "Rudresh Oza को {occupation} के रूप में कैसे हायर करें?",
    hireAnswer:
      "{email} पर ईमेल करें, संपर्क पेज का उपयोग करें, या LinkedIn पर संदेश भेजें। भूमिका या प्रोजेक्ट, समयसीमा और टीम का आकार बताने से वे ठोस जवाब दे पाते हैं।",
  },

  testimonials: {
    heading: "प्रशंसापत्र",
    carousel: "प्रशंसापत्र",
    slide: "{total} में से प्रशंसापत्र {n}",
    show: "{total} में से प्रशंसापत्र {n} दिखाएँ",
    previous: "पिछला प्रशंसापत्र",
    next: "अगला प्रशंसापत्र",
    showing: "{total} में से प्रशंसापत्र {n} दिख रहा है",
    quotesNotice:
      "उद्धरण उसी भाषा में दिखाए गए हैं जिसमें वे लिखे गए थे (अंग्रेज़ी)।",
  },

  share: {
    site: "इस साइट को शेयर करें",
    app: "{app} शेयर करें",
    shareOn: "यहाँ शेयर करें",
    copied: "लिंक कॉपी हो गया। इसे {target} चैट में पेस्ट करें।",
    copyManually: "यह लिंक कॉपी करें: {url}",
  },

  errors: {
    notFoundTitle: "पेज नहीं मिला",
    notFoundBody: "आप जो पेज खोज रहे हैं वह मौजूद नहीं है या हटा दिया गया है।",
    goHome: "होम पर जाएँ",
    errorTitle: "यह पेज लोड नहीं हुआ",
    errorBody:
      "हमारी ओर से कुछ गड़बड़ हो गई। आप पेज रीफ़्रेश कर सकते हैं या होम पर लौट सकते हैं।",
    tryAgain: "फिर कोशिश करें",
  },

  seo: {
    siteDescription:
      "Rudresh Oza जयपुर, भारत के Forward Deployed Engineer (FDE) हैं, जो फुल-स्टैक ऐप, Azure और AWS क्लाउड प्लेटफ़ॉर्म और जनरेटिव AI एजेंट सिस्टम बनाते हैं।",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer (FDE)",
    imageAlt: "Rudresh Oza — Forward Deployed Engineer (FDE), क्लाउड और GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer और GenAI डेवलपर",
        description:
          "Rudresh Oza को हायर करें: जयपुर के Forward Deployed Engineer, जो रिमोट टीमों के लिए GenAI एजेंट, फुल-स्टैक ऐप और AWS व Azure क्लाउड प्लेटफ़ॉर्म बनाते हैं।",
      },
      "/about": {
        title: "Rudresh Oza के बारे में — फुल-स्टैक, क्लाउड और GenAI",
        description:
          "Rudresh Oza से मिलें: जयपुर के प्रोडक्ट-केंद्रित Forward Deployed Engineer, जिन्हें वेब ऐप, क्लाउड प्लेटफ़ॉर्म और AI प्रोडक्ट बनाने का {years} वर्षों का अनुभव है।",
      },
      "/projects": {
        title: "प्रोजेक्ट और केस स्टडी — GenAI, क्लाउड, वेब | Rudresh Oza",
        description:
          "Rudresh Oza की केस स्टडी: म्यूज़िक इंडस्ट्री के AI एजेंट, सप्लाई चेन डिजिटल ट्विन, बुकिंग प्लेटफ़ॉर्म, ऑन-डिवाइस ML वाले मोबाइल ऐप और Next.js वेबसाइट।",
      },
      "/training": {
        title: "GenAI, फुल-स्टैक और Databricks प्रशिक्षण | Rudresh Oza",
        description:
          "जयपुर में Rudresh Oza के कॉर्पोरेट प्रशिक्षण और ऑनलाइन कोर्स: GenAI, फुल-स्टैक, बैकएंड, क्लाउड, Databricks और Forward Deployed Engineering।",
      },
      "/contact": {
        title: "Rudresh Oza से संपर्क करें और हायर करें — रिमोट डेवलपर",
        description:
          "रिमोट GenAI, फुल-स्टैक या क्लाउड डेवलपर हायर करने, कॉर्पोरेट प्रशिक्षण बुक करने या Forward Deployed Engineer भूमिकाओं के लिए Rudresh Oza से संपर्क करें।",
      },
      "/forward-deployed-engineer": {
        title: "Forward Deployed Engineer (FDE) हायर करें | Rudresh Oza",
        description:
          "Rudresh Oza को हायर करें: जयपुर के Forward Deployed Engineer, जो अमेरिका, यूके, यूरोप और चीन की टीमों के लिए GenAI एजेंट और क्लाउड प्लेटफ़ॉर्म बनाते हैं।",
      },
      "/genai-developer": {
        title: "GenAI डेवलपर हायर करें: LangGraph एजेंट | Rudresh Oza",
        description:
          "Rudresh Oza को हायर करें: GenAI डेवलपर, जो RAG और ट्रेसिंग के साथ LangChain व LangGraph एजेंट बनाते हैं; अमेरिका, यूके, यूरोप और चीन की टीमों के साथ काम।",
      },
      "/full-stack-developer": {
        title: "फुल-स्टैक डेवलपर हायर करें: React और Node | Rudresh Oza",
        description:
          "Rudresh Oza को हायर करें: React, Next.js, Node.js, FastAPI, AWS और Azure के फुल-स्टैक डेवलपर, जो अमेरिका, यूके, यूरोप और चीन की टीमों के साथ रिमोट काम करते हैं।",
      },
    },
  },
};
