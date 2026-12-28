import type { Messages } from "./en";

export const ja: Messages = {
  site: {
    availability: "海外のリモートワークのご相談を受け付けています",
    location: "インド・ジャイプール",
    countries: {
      US: "アメリカ",
      CA: "カナダ",
      UK: "イギリス",
      DE: "ドイツ",
      CH: "スイス",
      SE: "スウェーデン",
      CN: "中国",
      AU: "オーストラリア",
      SG: "シンガポール",
      NZ: "ニュージーランド",
      IN: "インド",
    },
    regions: {
      "United States": "アメリカ",
      Canada: "カナダ",
      "United Kingdom": "イギリス",
      Europe: "ヨーロッパ",
      China: "中国",
      "Asia-Pacific": "アジア太平洋",
      India: "インド",
    },
  },

  nav: {
    "/": {
      label: "ホーム",
      summary: "Forward Deployed Engineer · クラウド & GenAI",
    },
    "/about": { label: "自己紹介", summary: "仕事の背景にいるエンジニア" },
    "/expertise": { label: "専門分野", summary: "スタック全体にわたるスキル" },
    "/experience": {
      label: "経歴",
      summary: "{years}年のエンジニア経験",
    },
    "/projects": {
      label: "プロジェクト",
      summary: "事例紹介と実際のクライアント案件",
    },
    "/snugbox": {
      label: "Snugbox",
      summary: "リンク保存用の自作Androidアプリ",
    },
    "/split-money": {
      label: "Split Money",
      summary: "旅行の割り勘用の自作Androidアプリ",
    },
    "/resume-builder": {
      label: "Folio",
      summary: "履歴書ビルダー＆テンプレート",
    },
    "/certifications": {
      label: "資格",
      summary: "検証可能な認定資格",
    },
    "/training": { label: "研修", summary: "担当している講座" },
    "/contact": { label: "お問い合わせ", summary: "まずはご相談ください" },
    "/accessibility": {
      label: "アクセシビリティ",
      summary: "閲覧設定とアクセシビリティ方針",
    },
    "/account": {
      label: "アカウント",
      summary: "プロフィールと保存した履歴書",
    },
  },

  chrome: {
    skipToContent: "メインコンテンツへ移動",
    homeLabel: "Rudresh Ozaのホーム",
    letsTalk: "ご相談はこちら",
    search: "検索",
    searchSite: "サイト内を検索",
    downloadResume: "履歴書をダウンロード",
    downloadResumePdf: "履歴書をダウンロード（PDF）",
    emailRudresh: "Rudreshにメールする",
    backToTop: "ページの先頭へ",
    hire: "採用：",
    hireByRole: "職種から探す",
    otherRoles: "ほかの職種",
    also: "ほかに：",
    madeWith: "愛を込めて",
    love: "愛",
    inIndia: "インドで制作",
    footerTagline:
      "丁寧に作られたソフトウェア、インテリジェントなシステム、拡張性のあるデジタルプロダクトを手がけています。",
    mainNavigation: "メインナビゲーション",
    mobileNavigation: "モバイルナビゲーション",
    menu: "メニュー",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    previewTitle: "{page}のプレビュー",
    youAreHere: "現在のページ",
    switchToLight: "ライトモードに切り替え",
    switchToDark: "ダークモードに切り替え",
    language: "言語",
    languageMenu: "言語を選択",
    currentLanguage: "現在の言語：{language}",
    englishOnlyNotice: "このページの詳細な内容は英語のみで公開しています。",
    opensInNewTab: "（新しいタブで開きます）",
    translationNote: "AIの支援を受けて翻訳しています。原文は英語版です。",
    googleTranslate: "その他の言語（Google 翻訳）",
    googleTranslateNote:
      "Google による機械翻訳です。不正確な場合があり、ページは Google の翻訳サービスで開きます。",
  },

  palette: {
    placeholder: "ページ、プロジェクト、講座、資格を検索…",
    empty:
      "該当なし。「GenAI」「Databricks」「お問い合わせ」などをお試しください。",
    groups: {
      MostLoving: "最も愛されているプロダクト",
      Pages: "ページ",
      Projects: "プロジェクト",
      Courses: "講座",
      Certifications: "資格",
      Actions: "操作",
    },
    mostLovingProduct: "Most Loving Product",
    hireRole: "{role}として採用する",
    toggleTheme: "テーマを切り替え",
    copyEmail: "メールアドレスをコピー",
    copied: "{email}をコピーしました",
    emailIs: "メール：{email}",
    opensInNewTab: "新しいタブで開きます",
    navigate: "移動",
    open: "開く",
    close: "閉じる",
    signIn: "Googleでログイン",
    signOut: "ログアウト",
  },

  hero: {
    titleLead: "Forward Deployed Engineer",
    titleMuted: "GenAIエージェント、アプリ、クラウド基盤を構築",
    description:
      "クライアントのチームに入り、最初の対話から本番運用まで伴走します。現在はフリーランスでAIサプライチェーンのソリューションを手がけ、以前はAnchorの予約プラットフォームで、{clients}社以上のクライアントが利用する送迎・割り勘機能を担当しました",
    exploreWork: "実績を見る",
    highlights: "経歴のハイライト",
    portraitAlt: "Rudresh Oza",
    facts: [
      { label: "プロとしてのエンジニア経験年数", context: "2020年から" },
      {
        label: "送迎・割り勘機能を利用したクライアント数",
        context: "フルスタック · Anchor",
      },
      {
        label: "6か月間の特典交換トランザクション数",
        context: "プロダクトへの貢献",
      },
      {
        label: "送迎・割り勘トランザクションの高速化",
        context: "パフォーマンス",
      },
      {
        label: "フルスタックとGenAIを指導した受講者数",
        context: "研修 · 5年間",
      },
    ],
  },

  work: {
    selectedHeading: "主な実績",
    selectedDescription:
      "全{count}件のうち3件を、アーキテクチャと処理されるリクエストの流れとあわせて紹介します",
    viewAll: "すべてのプロジェクトを見る（{count}件）",
    galleryHeading: "プロジェクトと事例紹介",
    galleryDescription:
      "{count}件のプロジェクト。クライアントには{clients}などがあります",
    caseStudies: "事例紹介",
    liveProducts: "公開中のプロダクト",
    categoriesLabel: "プロジェクトのカテゴリ",
    categories: {
      All: "すべて",
      "Full Stack": "フルスタック",
      Mobile: "モバイル",
      Web: "Web",
      Cloud: "クラウド",
      GenAI: "GenAI",
      "Data Engineering": "データエンジニアリング",
    },
    categoryCard: {
      GenAI: "生成AI",
      Cloud: "クラウド・エンジニアリング",
    },
    projectOne: "{count}件のプロジェクト",
    projectMany: "{count}件のプロジェクト",
    inCategory: "{category}カテゴリ内",
    moreTech: "その他の技術",
    client: "クライアント",
    requestFlow: "{title}：リクエストの流れ",
    exploreCaseStudy: "事例を見る",
    exploreCaseStudyAria: "事例を見る：{title}",
    caseStudy: "事例紹介",
    live: "公開中",
    liveAria: "{title}の{label}（新しいタブで開きます）",
    companyWebsites: "企業Webサイト",
    empty: "このカテゴリにはまだプロジェクトがありません。",
    showAll: "すべてのプロジェクトを表示",
    illustrative: "イメージ図としてのアーキテクチャ",
    layersHeading: "手がけているレイヤー",
    layersHint: "レイヤーを選ぶと担当内容が表示されます",
    layersLabel: "エンジニアリングのレイヤー",
    layersLine1: "ひとつのシステム。",
    layersLine2: "無限の可能性。",
    layersCaption: "フルスタック · クラウド · AI · データ",
  },

  globe: {
    heading: "11か国のクライアント",
    description:
      "インド国内の9都市を含みます。場所を選ぶと地球儀がその地点へ回転します。",
    countriesLabel: "クライアントの国",
    canvasLabel:
      "クライアント所在国のマーカーを示した地球儀。選択中：{country}",
    pause: "地球儀の回転を停止",
    resume: "地球儀の回転を再開",
    credit: "地球の画像：NASA Earth Observatory",
    earthAlt: "大陸が見える地球",
  },

  collab: {
    description:
      "拠点は{location}、タイムゾーンは{timezone}で、11か国のクライアントと仕事をしています。ポジションのご相談、プロジェクトの概要、ご質問をお送りください。",
    contact: "お問い合わせ",
    downloadResume: "履歴書をダウンロード",
    linkedin: "LinkedInでつながる",
  },

  about: {
    howIWork: "仕事の進め方",
    hireAs:
      "{fde}、{genai}、{fullstack}として、アメリカ、イギリス、ヨーロッパ、中国のチームに参画できます。",
    roleNames: {
      fde: "Forward Deployed Engineer",
      genai: "GenAI開発者",
      fullstack: "フルスタック開発者",
    },
    paragraph1:
      "Rudreshです。Webアプリケーション、企業向けソフトウェア、クラウドベースのプラットフォーム、AIを活用したソリューションの開発に{years}年携わってきたソフトウェアエンジニアです。",
    paragraph2:
      "インターフェースやバックエンドサービスの設計から、AIワークフローの開発、本番環境の信頼性向上まで、エンジニアリングの全工程に携わっています。",
    paragraph3:
      "複雑な課題の解決、保守しやすいアーキテクチャの設計、分散チームとの協働を通じて、事業に実際の価値をもたらすプロダクトを届けることを大切にしています。",
    moreAboutMe: "私についてもっと知る",
    principles: [
      {
        title: "拡張を前提とした設計",
        text: "ビジネス要件の変化に合わせて進化できる、保守しやすいシステムを構築します。",
      },
      {
        title: "目的のあるAI活用",
        text: "言語モデルとエージェント型ワークフローを、現実的な課題の解決に活用します。",
      },
      {
        title: "本番環境での信頼性",
        text: "可観測性、パフォーマンス、運用上の信頼性を重視します。",
      },
      {
        title: "コードにとどまらないオーナーシップ",
        text: "アーキテクチャ、実装、デプロイ、改善の各段階で貢献します。",
      },
    ],
    eyebrow: "コードの向こうにいる人",
    title: "プロダクト視点のエンジニアリング。",
    description:
      "丁寧なアーキテクチャ、実用的なAI、そして最初のアイデアから本番運用までの当事者意識。",
    figure: "図01 — ポートレート",
    illustrated: "イラスト",
    portraitAlt: "Rudresh Ozaのイラストポートレート",
    hubYears: "{years}年",
    hubCaption: "クラウド & GenAI",
    philosophyEyebrow: "エンジニアリングの考え方",
    philosophyHeading: "シンプルに。スケールさせる。成果につなげる。",
    philosophy: [
      {
        title: "複雑さの前にアーキテクチャ",
        text: "適切な抽象度を選び、保守性を考えて設計します。",
      },
      {
        title: "機能としてのパフォーマンス",
        text: "効率的なAPI、データアクセス、レンダリングで、応答性の高いアプリケーションを構築します。",
      },
      {
        title: "インテリジェントなシステムで実用的な成果を",
        text: "意味のあるビジネス課題を解決できるときに、AIを組み込みます。",
      },
      {
        title: "開始から本番まで責任を持つ",
        text: "品質、テスト、可観測性、デプロイ、改善の繰り返しに責任を持ちます。",
      },
    ],
  },

  intros: {
    experience: {
      eyebrow: "キャリア",
      title: "ソフトウェアを作り、育ててきた経験。",
      description:
        "{years}年にわたるエンジニアリングへの責任と、{students}人以上の受講者への指導。顧客向けのWeb体験からクラウド基盤、インテリジェントなエージェントまで手がけてきました。{definition}",
    },
    certifications: {
      eyebrow: "資格",
      title: "クラウド、データ、AIにわたる認定資格。",
      description:
        "実務のエンジニアリングを裏付ける業界認定資格です。いずれも発行元で確認できます。",
    },
    training: {
      eyebrow: "研修・メンタリング",
      title: "本番で作っているものを教えます。",
      description:
        "{trainingYears}年間で{students}人以上の学生や社会人に、フルスタックWeb開発と生成AIを指導してきました。バックエンドとデータベース設計、クラウドインフラ、Databricks、Forward Deployed Engineeringの専用コースもあります。",
    },
    accessibility: {
      eyebrow: "アクセシビリティ",
      title: "読みやすい形でご覧ください。",
      description:
        "文字サイズ、コントラスト、動き、書体を調整できます。変更はすべてのページにすぐ反映され、この端末に保存されます。",
    },
  },

  a11y: {
    displayHeading: "表示設定",
    savedNote: "このブラウザにのみ保存され、どこにも送信されません。",
    textSize: "文字サイズ",
    sizes: { default: "標準", large: "大", larger: "特大" },
    settings: {
      reduceMotion: {
        label: "動きを減らす",
        description:
          "回転する地球儀、スクロールに合わせて描かれる線、走る車、ホバー時の浮き上がり、テーマ切り替えの演出を停止します。",
      },
      highContrast: {
        label: "高コントラスト",
        description:
          "ライトテーマとダークテーマのどちらでも、文字をより濃く、枠線をより強く、背景を単色にします。",
      },
      readableFont: {
        label: "読みやすいフォント",
        description:
          "弱視の方向けに設計されたAtkinson Hyperlegibleに切り替え、余白もゆったりさせます。",
      },
      underlineLinks: {
        label: "リンクに下線を付ける",
        description:
          "本文中のリンクに下線を付け、色だけに頼らず見分けられるようにします。",
      },
    },
    deviceMotion:
      "お使いの端末がすでに動きの軽減を求めているため、この設定はオンのままになります。",
    reset: "初期設定に戻す",
    savedStatus: "この端末に保存しました。",
    resetStatus: "設定を初期状態に戻しました。",
    statementEyebrow: "アクセシビリティ方針",
    statementHeading: "このサイトがすでに行っていること。",
    features: [
      {
        title: "キーボード操作",
        detail:
          "リンク、ボタン、各種コントロールにTabキーで移動でき、フォーカスの枠線が見えるように表示されます。",
      },
      {
        title: "コマンドパレット",
        detail:
          "⌘KまたはCtrl+Kを押すと、すべてのページ、プロジェクト、講座、資格を検索して移動できます。",
      },
      {
        title: "動きの設定の反映",
        detail:
          "端末が動きの軽減を求めている場合は、ここで何も変更しなくてもアニメーションが止まります。",
      },
      {
        title: "控えめな装飾",
        detail:
          "装飾用の線、図、アイコンはスクリーンリーダーから隠し、アイコンのみのボタンにはラベルを付けています。",
      },
      {
        title: "ライトテーマとダークテーマ",
        detail:
          "ヘッダーまたはコマンドパレットからテーマを切り替えられ、選択はこの端末に保存されます。",
      },
      {
        title: "スキップリンク",
        detail:
          "Tabキーを押して最初に移動する先は、ヘッダーを飛ばしてメインコンテンツへ移動するリンクです。",
      },
      {
        title: "対応言語",
        detail:
          "サイトは{count}言語で利用でき、ヘッダーまたはフッターから切り替えられます。各ページは言語を宣言しているため、スクリーンリーダーが正しく読み上げます。翻訳済みページ内の英語のみのコンテンツには、英語であることを示しています。",
      },
    ],
    feedback: "使いにくい点を見つけたら、{link}。確認します。",
    feedbackLink: "{email}までメールをお送りください",
    feedbackSubject: "アクセシビリティに関するご意見",
  },

  experienceExtras: {
    education: "学歴",
    degree: "工学士（B.Tech）· コンピュータサイエンス",
    trainingEyebrow: "研修・メンタリング",
    studentsTrained: "指導した受講者数",
    viewTraining: "研修と講座を見る",
  },

  contact: {
    eyebrow: "お問い合わせ",
    title: "意味のあるものを一緒に作りましょう。",
    description:
      "フルスタック開発、クラウド基盤、生成AI、データシステムに関するご相談はありますか。お気軽にご連絡ください。",
    heading: "まずは会話から始めましょう。",
    intro:
      "エンジニアリングの品質、オーナーシップ、協働、継続的な学びを大切にする、海外のリモートチームに関心があります。",
    downloadResume: "履歴書をダウンロード",
    nameLabel: "お名前",
    namePlaceholder: "お名前を入力",
    emailLabel: "仕事用メールアドレス",
    emailPlaceholder: "you@company.com",
    subjectLabel: "件名",
    subjectPlaceholder: "一緒に取り組みたいご提案",
    messageLabel: "メッセージ",
    messagePlaceholder: "チームやプロジェクトについてお聞かせください…",
    errorName: "お名前を入力してください。",
    errorEmail: "有効なメールアドレスを入力してください。",
    errorSubject: "件名を入力してください。",
    errorMessage: "メッセージを入力してください。",
    signIn: "Googleでログイン",
    signInPrompt: "すると、お名前とメールアドレスが入力されます。",
    draftNote:
      "お使いのメールアプリで下書きが開きます。メッセージは、メールを送信した時点で初めて送られます。",
    submit: "メールの下書きを開く",
    submitting: "下書きを開いています…",
    draftReady:
      "メールの下書きを用意しました。メールアプリから送信するとメッセージが届きます。",
    draftFailed:
      "メールアプリを開けませんでした。{email}まで直接メールをお送りください。",
  },

  faq: {
    eyebrow: "よくある質問",
    title: "よくあるご質問",
    fdeDefinition:
      "Forward Deployed Engineer（FDE）とは、クライアントのチームの中で直接働き、プロダクトやAIプラットフォームをそのクライアントに合った実用的なソリューションに仕上げるソフトウェアエンジニアです。",
    certificationItem: "{name}（{issuer}）",
    courseHours: "{title}（{hours}時間）",
    about: [
      {
        question: "Forward Deployed Engineerとは何ですか？",
        answer:
          "{definition} FDEは、利用者と一緒に課題の範囲を定め、ソフトウェアを構築・統合し、本番展開が終わるまで関わります。フルスタック、クラウド、顧客対応のスキルを組み合わせて働きます。",
      },
      {
        question: "Rudresh Ozaは何をしていますか？",
        answer:
          "{name}は{location}を拠点とする{role}です。LangChainとLangGraphによる生成AIエージェント、React、Node.js、FastAPIによるフルスタックWebアプリ、AWSとAzureによるクラウド基盤を、{clients}などのクライアント向けに構築しています。",
      },
      {
        question: "Rudresh Ozaの経験年数はどのくらいですか？",
        answer:
          "{name}は{year}年から{years}年にわたり、HornBlower Encore Studio、RevDau Industries、Celebal Technologies、そしてフリーランスとして、ソフトウェアエンジニアリングに携わってきました。並行して{trainingYears}年間、{students}人以上の学生や社会人を指導しています。",
      },
      {
        question: "Rudresh Ozaはどのような資格を持っていますか？",
        answer: "{name}は検証可能な資格を{count}件保有しています：{list}。",
      },
    ],
    contact: [
      {
        question: "Rudresh Ozaはリモートワークに対応していますか？",
        answer:
          "はい。{name}は海外のリモートワークを歓迎しており、{location}から{timezone}で働いています。11か国のクライアントに成果を届けた実績があり、ジャイプールでの現地勤務にも対応できます。",
      },
      {
        question: "Rudresh Ozaにはどのようなことを相談できますか？",
        answer:
          "海外チームでのForward Deployed Engineerの役割、GenAIエージェントやRAGのプロジェクト、フルスタックのWebアプリ・モバイルアプリ、AWSやAzureのクラウド基盤、Databricksによるデータエンジニアリング、企業研修や大学向け研修についてご相談いただけます。",
      },
      {
        question: "Rudresh Ozaへはどう連絡すればよいですか？",
        answer:
          "{email}へメールするか、このページのお問い合わせフォーム（メールアプリで下書きが開きます）をご利用いただくか、LinkedInでメッセージをお送りください。役割やプロジェクト、時期、チームの規模を添えていただくと、具体的にお返事しやすくなります。",
      },
    ],
    training: [
      {
        question: "Rudresh Ozaはどのような形式の研修を提供していますか？",
        answer:
          "Rudreshは{count}種類の形式を提供しています：{list}。講座はオンラインでも現地でも実施でき、いずれもデモではなく実際のクライアント案件をもとに作られています。",
      },
      {
        question: "講座の長さはどのくらいですか？",
        answer:
          "{count}つの基幹講座は、{min}時間から{max}時間までです：{list}。",
      },
      {
        question: "チームや大学向けの研修はどう申し込みますか？",
        answer:
          "研修のご相談メールを送るか、お問い合わせページから対象者、目的、希望の形式をお知らせください。Rudreshがグループに合った講座構成とモジュールをご提案します。",
      },
    ],
  },

  roles: {
    contact: "お問い合わせ",
    seeCaseStudies: "事例を見る",
    proofEyebrow: "実績",
    workHeading: "実績が物語る仕事",
    stackEyebrow: "技術スタック",
    stackHeading: "使っている技術",
    whereEyebrow: "対応地域",
    whereHeading: "アメリカ、イギリス、ヨーロッパ、中国のチームと協働",
    whereDescription:
      "これらの地域でクライアント案件を納品してきました。現在はインド・ジャイプールからIST（UTC+5:30）でリモート勤務しています。",
    credentialsEyebrow: "資格",
    credentialsHeading: "検証可能な認定資格",
    verify: "資格を確認する",
    alsoTeach: "この分野は研修でも教えています。{course}講座をご覧ください。",
    faqEyebrow: "採用に関するご質問",
    faqTitle: "{role}の採用について",
    fde: {
      label: "Forward Deployed Engineer",
      eyebrow: "Forward Deployed Engineerを採用する",
      title: "Forward Deployed Engineer",
      occupation: "Forward Deployed Engineer（FDE）",
      intro:
        "{definition} Rudresh Ozaは{location}から、この形で仕事をしています。クライアントのチームの中に入り、最初の対話から本番運用まで、GenAIエージェント、フルスタックのプロダクト、クラウド基盤を構築します。クライアント案件はアメリカ、イギリス、ヨーロッパ、中国に及びます。",
      leadQuestion: "Forward Deployed Engineerとは何ですか？",
      leadAnswer:
        "{definition} Rudresh Ozaは、利用者と一緒に課題の範囲を定め、ソフトウェアを構築・統合し、本番展開が終わるまで関わります。",
    },
    genai: {
      label: "GenAI開発者",
      eyebrow: "GenAI開発者を採用する",
      title: "GenAI開発者",
      occupation: "生成AI開発者",
      intro:
        "Rudresh Ozaは、LangChainとLangGraphで生成AIエージェントを構築しています。メモリ、チェックポイント付きの状態管理、構造化出力、トレース可能な実行を備えた、ツール連携型のエージェントです。{location}から、アメリカ、イギリス、ヨーロッパ、中国のチームと仕事をしています。",
      leadQuestion: "Rudresh OzaはGenAI開発者として何を構築していますか？",
      leadAnswer:
        "LangChainとLangGraphによるツール連携型のエージェントで、メモリ、チェックポイント付きの状態管理、構造化出力、トレース可能な実行を備えています。例：{examples}。",
    },
    fullstack: {
      label: "フルスタック開発者",
      eyebrow: "フルスタック開発者を採用する",
      title: "フルスタック開発者",
      occupation: "フルスタック開発者",
      intro:
        "Rudresh Ozaは{years}年の経験を持つフルスタック開発者です。ReactとNext.jsのインターフェース、Node.jsとFastAPIのサービス、AzureとAWSのクラウド基盤を手がけています。{clients}社以上のクライアント向けの送迎・割り勘機能、分析ダッシュボード、AI機能の開発実績があります。{location}から、アメリカ、イギリス、ヨーロッパ、中国のチームとリモートで仕事をしています。",
      leadQuestion:
        "Rudresh Ozaはフルスタック開発者として何を構築していますか？",
      leadAnswer:
        "ReactとNext.jsのインターフェース、Node.jsとFastAPIのサービス、AzureとAWSのクラウド基盤です。例：{examples}。",
    },
    regionQuestion:
      "Rudresh Ozaはアメリカ、イギリス、ヨーロッパ、中国のチームと仕事ができますか？",
    regionAnswer:
      "はい。クライアント案件は{countries}に及び、{availability}。拠点は{location}で、タイムゾーンは{timezone}です。",
    projectsQuestion:
      "{occupation}としての仕事がわかるプロジェクトはどれですか？",
    projectsAnswer:
      "{examples}です。いずれにも、アーキテクチャと本人の担当範囲をまとめた事例紹介があります。",
    hireQuestion:
      "Rudresh Ozaを{occupation}として採用するにはどうすればよいですか？",
    hireAnswer:
      "{email}へメールするか、お問い合わせページをご利用いただくか、LinkedInでメッセージをお送りください。役割やプロジェクト、時期、チームの規模を添えていただくと、具体的にお返事しやすくなります。",
  },

  testimonials: {
    heading: "お客様の声",
    carousel: "お客様の声",
    slide: "お客様の声 {n}／{total}",
    show: "お客様の声 {n}／{total}を表示",
    previous: "前のお客様の声",
    next: "次のお客様の声",
    showing: "お客様の声 {n}／{total}を表示中",
    quotesNotice: "お客様の声は、原文の言語（英語）のまま掲載しています。",
  },

  share: {
    site: "このサイトを共有",
    app: "{app}を共有",
    shareOn: "共有先",
    copied: "リンクをコピーしました。{target}のチャットに貼り付けてください。",
    copyManually: "このリンクをコピーしてください：{url}",
  },

  errors: {
    notFoundTitle: "ページが見つかりません",
    notFoundBody: "お探しのページは存在しないか、移動した可能性があります。",
    goHome: "ホームへ戻る",
    errorTitle: "ページを読み込めませんでした",
    errorBody:
      "こちら側で問題が発生しました。再読み込みするか、ホームへお戻りください。",
    tryAgain: "もう一度試す",
  },

  seo: {
    siteDescription:
      "Rudresh Ozaは、インド・ジャイプールを拠点とするForward Deployed Engineer（FDE）です。フルスタックアプリ、AzureとAWSのクラウド基盤、生成AIエージェントシステムを構築しています。",
    titleSuffix: "Rudresh Oza — Forward Deployed Engineer（FDE）",
    imageAlt:
      "Rudresh Oza — Forward Deployed Engineer（FDE）、クラウド & GenAI",
    pages: {
      "/": {
        title: "Rudresh Oza — Forward Deployed Engineer・GenAI開発者",
        description:
          "Forward Deployed EngineerのRudresh Ozaを採用。インド・ジャイプール拠点で、GenAIエージェント、フルスタックアプリ、AWS・Azureクラウド基盤をリモートチーム向けに開発します。",
      },
      "/about": {
        title: "Rudresh Ozaについて — フルスタック・クラウド・GenAIエンジニア",
        description:
          "インド・ジャイプール拠点のForward Deployed Engineer、Rudresh Oza。Webアプリ、クラウド基盤、AIプロダクトの開発に{years}年携わってきた、プロダクト視点のエンジニアです。",
      },
      "/projects": {
        title: "プロジェクトと事例 — GenAI・クラウド・Web | Rudresh Oza",
        description:
          "Rudresh Ozaの事例紹介。音楽業界向けAIエージェント、サプライチェーンのデジタルツイン、予約プラットフォーム、オンデバイスMLのモバイルアプリ、Next.jsのWebサイト。",
      },
      "/training": {
        title: "GenAI・フルスタック・Databricks研修 | Rudresh Oza",
        description:
          "Rudresh Ozaによる企業研修とオンライン講座。GenAI、フルスタック、バックエンド、クラウド、Databricks、Forward Deployed Engineeringを実際の案件をもとに指導します。",
      },
      "/contact": {
        title: "Rudresh Ozaへのお問い合わせ・採用 — リモート開発者",
        description:
          "リモートのGenAI・フルスタック・クラウド開発者の採用、企業研修のご依頼、Forward Deployed Engineerのポジションのご相談は、Rudresh Ozaまでお問い合わせください。",
      },
      "/forward-deployed-engineer": {
        title: "Forward Deployed Engineer（FDE）採用 | Rudresh Oza",
        description:
          "Forward Deployed EngineerのRudresh Ozaを採用。インド・ジャイプール拠点で、アメリカ、イギリス、ヨーロッパ、中国のチーム向けにGenAIエージェントとクラウド基盤を構築します。",
      },
      "/genai-developer": {
        title: "GenAI開発者の採用：LangGraphエージェント | Rudresh Oza",
        description:
          "GenAI開発者のRudresh Ozaを採用。LangChainとLangGraphで、RAGとトレースを備えたエージェントを構築し、アメリカ、イギリス、ヨーロッパ、中国のチームと協働します。",
      },
      "/full-stack-developer": {
        title: "フルスタック開発者の採用：React・Node | Rudresh Oza",
        description:
          "フルスタック開発者のRudresh Ozaを採用。React、Next.js、Node.js、FastAPI、AWS、Azureに対応し、アメリカ、イギリス、ヨーロッパ、中国のチームとリモートで協働します。",
      },
    },
  },
};
