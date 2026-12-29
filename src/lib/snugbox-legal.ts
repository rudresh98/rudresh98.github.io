// Browser-safe and asset-free: the Snugbox privacy, terms, and support pages, the SEO module, sitemap,
// llms.txt, and the command palette all read from here. English-only, like the app pages.
// Every statement restates what the Snugbox page already says the app does (see snugbox.ts); where the
// policy goes beyond that (what is stored, what is sent), it is the owner's to confirm before a store listing.
import { profile } from "./portfolio";
import type { Faq } from "./faq";
import { snugbox } from "./snugbox";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type SnugboxLegalId = "privacy" | "terms" | "support";
export type SnugboxLegalPath =
  "/snugbox/privacy" | "/snugbox/terms" | "/snugbox/support";

export type SnugboxLegalPage = {
  id: SnugboxLegalId;
  path: SnugboxLegalPath;
  // Short label for links, the command palette, and breadcrumbs.
  label: string;
  eyebrow: string;
  title: string;
  // Search title (≤60 characters).
  seoTitle: string;
  // Search description (≤160 characters).
  description: string;
  // The one-paragraph plain-language summary shown first and marked speakable.
  summary: string;
  keywords: string[];
  sections: LegalSection[];
  faqs?: Faq[];
};

// ISO date the policies were last revised; shown on the pages and used as the sitemap lastmod.
export const snugboxLegalUpdated = "2026-12-29";

export const snugboxLegalContact = {
  email: profile.email,
  developer: profile.name,
  location: profile.location,
  supportSubject: "Snugbox support",
  // Asked for in the support email so a report can be reproduced.
  supportTemplate: [
    "What happened:",
    "",
    "What I expected:",
    "",
    "Steps to reproduce:",
    "",
    "Snugbox version (Settings, bottom of the screen):",
    "Android version:",
    "Phone model:",
  ].join("\n"),
};

export function supportMailto() {
  const { email, supportSubject, supportTemplate } = snugboxLegalContact;
  return `mailto:${email}?subject=${encodeURIComponent(supportSubject)}&body=${encodeURIComponent(supportTemplate)}`;
}

const supportFaqs: Faq[] = [
  {
    question: "How do I save a link to Snugbox?",
    answer:
      "Share a link to Snugbox from any app on your phone, or tap the + button inside Snugbox and paste it. Snugbox fetches the title and source for you, then you can file the save into a collection.",
  },
  {
    question: "Why does a saved link show no preview?",
    answer:
      "Snugbox gets a preview by asking the link's website for its title and source. If you are offline, or the site does not share that information, the save keeps its link without a preview. Check your connection and try saving it again.",
  },
  {
    question: "How do I back up my saves?",
    answer:
      "Open Settings and choose Export backup to create a backup file of your saves. Keep that file somewhere safe, such as your cloud storage, because Snugbox does not store a copy for you.",
  },
  {
    question: "How do I bring my saves to a new phone or import bookmarks?",
    answer:
      "Copy your backup file to the new phone, then use Import bookmarks in Settings and pick the file. Import bookmarks also works for the bookmarks you already have.",
  },
  {
    question: "Reminders are not showing up. What should I check?",
    answer:
      "Make sure reminders are turned on in Snugbox Settings and that Android notifications are allowed for Snugbox in your phone's app settings. Some phones also stop background apps to save battery, so allow Snugbox to run in the background if reminders still do not arrive.",
  },
  {
    question: "Android blocks the install. What do I do?",
    answer: `Installing Snugbox from Google Play needs no extra permission. If you install the APK file${snugbox.apkHost ? ` hosted on ${snugbox.apkHost}` : ""} instead, Android may ask you to allow installing apps from that source first. Allow it when prompted, finish the install, and you can turn the permission off again afterwards. Only install the APK from the link on the Snugbox page.`,
  },
  {
    question: "How do I delete my data?",
    answer:
      "Uninstalling Snugbox removes its data from your phone. To keep your saves but clear them from the app, export a backup first. Backup files you created yourself stay wherever you stored them until you delete them.",
  },
  {
    question: "How do I report a bug or ask for a feature?",
    answer:
      "Email me using the button on this page. Say what happened, what you expected, and your Android version and phone model, and I will look into it. Feature ideas are welcome too.",
  },
];

export const snugboxLegalPages: SnugboxLegalPage[] = [
  {
    id: "privacy",
    path: "/snugbox/privacy",
    label: "Snugbox Privacy Policy",
    eyebrow: "Snugbox · Privacy",
    title: "Snugbox Privacy Policy",
    seoTitle: "Snugbox Privacy Policy | Rudresh Oza",
    description:
      "How the Snugbox Android app handles your data: saved links stay on your phone, there is no account, and the only outside requests are to fetch link previews.",
    summary:
      "Snugbox has no account and does not ask for your name or email. The links, collections, and settings you save stay on your phone, and I, the developer, do not receive them. When you save a link, the app contacts that link's website to fetch its title and preview.",
    keywords: [
      "snugbox privacy",
      "privacy policy",
      "data",
      "permissions",
      "snugbox data safety",
    ],
    sections: [
      {
        heading: "Who this policy covers",
        paragraphs: [
          `This policy describes how the Snugbox Android app handles information. Snugbox is made and maintained by ${profile.name}, an independent developer in ${profile.location}. "I" and "me" below mean ${profile.name}.`,
          "It covers the app only. This page sits on my portfolio website, which counts page visits with Google Analytics, and that is separate from anything the app does.",
        ],
      },
      {
        heading: "What Snugbox keeps on your phone",
        paragraphs: [
          "To do its job, the app stores the following on your device:",
        ],
        bullets: [
          "The links you save, with the title, source, and preview it fetched for each.",
          "Your collections, and which collection each save belongs to.",
          "Your settings: color theme, light or dark appearance, and your reminder choices.",
        ],
      },
      {
        heading: "What I collect",
        paragraphs: [
          "Snugbox has no sign-in and no account. I do not ask for your name, email address, phone number, or location, and the app does not send your saved links, collections, or settings to me or to a server I run.",
          "The app contains no advertising. I do not sell your information, and I do not share it with advertisers or data brokers.",
        ],
      },
      {
        heading: "Link previews and other websites",
        paragraphs: [
          "When you save a link, Snugbox asks that link's website for its title and source so it can show a preview. That request goes from your phone straight to the website, like opening the link in a browser, so the website can see your phone's IP address and may log the request under its own privacy policy.",
          "Links also open in your browser or in the app that handles them. What those sites do with your visit is up to them.",
        ],
      },
      {
        heading: "Permissions the app asks for",
        paragraphs: [
          "Snugbox asks for only what a feature needs, and each feature works when you leave it off:",
        ],
        bullets: [
          "Internet access, to fetch link previews.",
          "Notifications, if you turn on gentle reminders about new saves. Android may ask you to allow them.",
          "Files you choose, when you export a backup or import bookmarks. You pick the file or location yourself through Android's own picker.",
        ],
      },
      {
        heading: "Backups and imports",
        paragraphs: [
          "A backup is a file you create and store. It holds your saves, so keep it as private as you would the saves themselves. If you put it in cloud storage or send it to someone, that service's or person's handling of it is outside Snugbox.",
          "Depending on your phone's settings, Android's own device backup may also include app data. That is controlled by Android and your Google account, not by Snugbox.",
        ],
      },
      {
        heading: "How long data is kept and how to delete it",
        paragraphs: [
          "Snugbox keeps your saves on your phone until you delete them. Uninstalling the app removes its data from the phone. Backup files you made stay where you saved them until you delete them.",
          "Because I do not hold your data, I cannot look it up, export it, or erase it for you. Everything is in your hands on your device.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "Snugbox is a general-purpose tool and is not aimed at children. It does not collect personal information from anyone, children included.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "If the app changes in a way that affects your privacy, I will update this page and its date before the change ships. The date at the top shows the latest revision.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Questions about privacy? Email ${profile.email}, or use the Snugbox support page.`,
        ],
      },
    ],
  },
  {
    id: "terms",
    path: "/snugbox/terms",
    label: "Snugbox Terms of Use",
    eyebrow: "Snugbox · Terms",
    title: "Snugbox Terms of Use",
    seoTitle: "Snugbox Terms of Use | Rudresh Oza",
    description:
      "The terms for using the Snugbox Android app: free personal use, your saved links stay yours, provided as is, and how to contact the developer.",
    summary:
      "Snugbox is a free personal project provided as is. You keep ownership of the links you save and are responsible for what you save and how you use it. By installing or using the app, you agree to these terms.",
    keywords: [
      "snugbox terms",
      "terms of use",
      "terms and conditions",
      "license",
      "snugbox agreement",
    ],
    sections: [
      {
        heading: "Agreeing to these terms",
        paragraphs: [
          `These terms govern your use of the Snugbox Android app, made by ${profile.name}. By installing or using Snugbox you agree to them. If you do not agree, please do not use the app.`,
        ],
      },
      {
        heading: "What you can do with the app",
        paragraphs: [
          "I give you a free, personal, non-exclusive, non-transferable licence to install and use Snugbox on your own Android devices to save and organize links.",
          "Please do not copy, resell, or redistribute the app, remove its notices, or try to reverse engineer it except where the law allows you to.",
        ],
      },
      {
        heading: "Your saves",
        paragraphs: [
          "The links, collections, and backups you create are yours. I claim no rights over them, and the app keeps them on your device.",
          "You are responsible for what you save and how you use the app. Do not use Snugbox to break the law or to infringe anyone else's rights.",
        ],
      },
      {
        heading: "Other people's websites",
        paragraphs: [
          "Snugbox saves links to websites and apps I do not run. Titles and previews come from those sites, and I do not control, check, or endorse them or what they publish. Visiting them is subject to their own terms and privacy policies.",
        ],
      },
      {
        heading: "Installing Snugbox",
        paragraphs: [
          `Snugbox is distributed through Google Play, and as an APK file${snugbox.apkHost ? ` hosted on ${snugbox.apkHost}` : ""}. If you install the APK, Android may ask you to allow installing apps from that source. Only install Snugbox from the links on the Snugbox page, because I cannot vouch for copies from anywhere else.`,
        ],
      },
      {
        heading: "Keep your own backups",
        paragraphs: [
          "Snugbox stores your saves on your phone only. If you lose the phone, clear the app's data, or uninstall it, the saves are gone unless you exported a backup. Export backups regularly and keep them somewhere safe.",
        ],
      },
      {
        heading: "Changes and availability",
        paragraphs: [
          "Snugbox is a personal project. I may change it, add or remove features, or stop maintaining it at any time, and I do not promise that it will be available, free of errors, or work on every device.",
        ],
      },
      {
        heading: "No warranty",
        paragraphs: [
          'Snugbox is provided "as is" and "as available", without warranties of any kind, express or implied, including fitness for a particular purpose and that it will meet your needs or never lose data.',
        ],
      },
      {
        heading: "Limit of liability",
        paragraphs: [
          "To the fullest extent the law allows, I am not liable for any loss or damage arising from using or being unable to use Snugbox, including lost saves, lost backups, or content on websites you save. Nothing here limits any right you have that cannot be limited by law.",
        ],
      },
      {
        heading: "Ending your use",
        paragraphs: [
          "You can stop at any time by uninstalling the app. I may withdraw the app or these terms at any time.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of India, and the courts of Jaipur, Rajasthan, have jurisdiction, except where the law of your country gives you rights that apply regardless.",
        ],
      },
      {
        heading: "Changes to these terms",
        paragraphs: [
          "I may update these terms as the app changes. The date at the top shows the latest revision, and continuing to use Snugbox after an update means you accept it.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `Questions about these terms? Email ${profile.email}, or use the Snugbox support page.`,
        ],
      },
    ],
  },
  {
    id: "support",
    path: "/snugbox/support",
    label: "Snugbox Support",
    eyebrow: "Snugbox · Support",
    title: "Snugbox Support",
    seoTitle: "Snugbox Support & Contact | Rudresh Oza",
    description:
      "Get help with the Snugbox Android app: email the developer, see what to include in a bug report, and read answers on saving links, backups, and reminders.",
    summary: `Stuck or found a bug? Email ${profile.email} and I will reply as soon as I can. Include what happened, your Android version, and your phone model so I can reproduce it. Common questions are answered below.`,
    keywords: [
      "snugbox support",
      "snugbox help",
      "contact support",
      "report a bug",
      "snugbox contact",
    ],
    sections: [
      {
        heading: "What to include in your email",
        paragraphs: [
          "The button above opens a draft in your mail app with these prompts filled in. The more detail you give, the faster I can find the cause.",
        ],
        bullets: [
          "What happened, and what you expected instead.",
          "The steps that lead to it.",
          "Your Snugbox version, shown at the bottom of Settings.",
          "Your Android version and phone model.",
          "A screenshot, if it helps. Please crop out anything private first.",
        ],
      },
      {
        heading: "About replies",
        paragraphs: [
          "I am one person building Snugbox alongside other work, so I cannot promise a reply time, but I read every message. Please do not send passwords or other secrets by email. Snugbox never needs them.",
        ],
      },
    ],
    faqs: supportFaqs,
  },
];

export const getSnugboxLegalPage = (id: SnugboxLegalId) =>
  snugboxLegalPages.find((page) => page.id === id)!;

// A plain-text copy of a page for llms-full.txt.
export function snugboxLegalText(page: SnugboxLegalPage) {
  return [
    page.summary,
    ...page.sections.flatMap((section) => [
      `${section.heading}: ${section.paragraphs.join(" ")}`,
      ...(section.bullets ?? []).map((item) => `- ${item}`),
    ]),
    ...(page.faqs ?? []).map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`),
  ].join("\n");
}
