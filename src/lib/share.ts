// Browser-safe and asset-free: every target is a plain link, so the launcher works in prerendered HTML.
import { apps } from "./apps";
import { canonicalPath, canonicalUrl, site } from "./seo";
import { defaultLocale, fmt, localePath, type Locale } from "./i18n";
import { messagesFor } from "./messages";

export interface ShareLink {
  url: string;
  text: string;
  // The launcher's accessible name, saying what it shares.
  label: string;
}

export const homeShare: ShareLink = {
  url: canonicalUrl("/"),
  text: site.titleSuffix,
  label: "Share this site",
};
// An app page with its own preview card shares itself so that card shows; every other page,
// including an app page without a card, shares the homepage.
export function shareLinkFor(
  pathname: string,
  locale: Locale = defaultLocale,
): ShareLink {
  const app = apps.find(
    (candidate) =>
      candidate.shareImage &&
      canonicalPath(candidate.path) === canonicalPath(pathname),
  );
  return app
    ? {
        url: canonicalUrl(app.path),
        text: `${app.name} — ${app.tagline}`,
        label: fmt(messagesFor(locale).share.app, { app: app.name }),
      }
    : locale === defaultLocale
      ? homeShare
      : {
          // The homepage in the visitor's language, so the link they send opens in the language they read.
          url: canonicalUrl(localePath("/", locale)),
          text: messagesFor(locale).seo.titleSuffix,
          label: messagesFor(locale).share.site,
        };
}

export type ShareTargetId =
  "whatsapp" | "instagram" | "linkedin" | "telegram" | "snapchat" | "sms";

export interface ShareTarget {
  id: ShareTargetId;
  label: string;
  href: string;
  // Opens in a new tab; the sms: scheme hands off to the messaging app in place.
  external: boolean;
  // Instagram has no link-share URL, so the link is copied before its inbox opens.
  copyFirst?: boolean;
}

// Official share links: phones route these https URLs straight into the installed app.
export function shareTargets(link: ShareLink): readonly ShareTarget[] {
  const message = encodeURIComponent(`${link.text} ${link.url}`);
  const url = encodeURIComponent(link.url);
  return [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/?text=${message}`,
      external: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/direct/inbox/",
      external: true,
      copyFirst: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      external: true,
    },
    {
      id: "telegram",
      label: "Telegram",
      href: `https://t.me/share/url?url=${url}&text=${encodeURIComponent(link.text)}`,
      external: true,
    },
    {
      id: "snapchat",
      label: "Snapchat",
      href: `https://www.snapchat.com/share?link=${url}`,
      external: true,
    },
    {
      id: "sms",
      label: "Messages",
      // `?&body=` is the form both iOS and Android accept.
      href: `sms:?&body=${message}`,
      external: false,
    },
  ];
}

// Corner variant of folder-preview's circular fan: endpoints-inclusive, from straight up to
// straight left, so a bottom-right launcher never pushes a bubble off-screen.
export function fanPositions(
  count: number,
  radius: number,
  from = Math.PI / 2,
  to = Math.PI,
) {
  return Array.from({ length: count }, (_, i) => {
    const angle = count > 1 ? from + ((to - from) * i) / (count - 1) : from;
    // `+ 0` folds -0 into 0 for the axis-aligned ends.
    return {
      x: Math.round(radius * Math.cos(angle)) + 0,
      y: Math.round(-radius * Math.sin(angle)) + 0,
    };
  });
}
