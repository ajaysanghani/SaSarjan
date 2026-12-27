/**
 * Central site configuration.
 *
 * Name, motto, external destinations and contact details. Brands and logos are in
 * `brands.ts`, and the words on each page are in `src/content/`.
 *
 * External URLs can be written here directly (the first argument of
 * `urlSetting` / `setting`) or supplied through environment variables (see
 * `.env.example`), which take precedence. Optional links that are empty are
 * simply not shown.
 */

import { siteBrand } from "./brands";

/** Returns the env value if set, otherwise the value written here, otherwise null. */
function setting(direct: string, fromEnv: string | undefined): string | null {
  const value = fromEnv?.trim() || direct.trim();
  return value || null;
}

/** Like `setting`, but only accepts absolute http(s) URLs. */
function urlSetting(direct: string, fromEnv: string | undefined): string | null {
  const value = setting(direct, fromEnv);
  if (!value) return null;
  try {
    const { protocol } = new URL(value);
    return protocol === "https:" || protocol === "http:" ? value : null;
  } catch {
    return null;
  }
}

export const siteConfig = {
  /** Public name of the site, from the SaSarjan entry in brands.ts (the logo is there too). */
  name: siteBrand.name,

  /** Motto, shown with the name in page titles and the footer. */
  motto: "CoCreate India's Future",

  /** Mission, shown in the footer and in structured data. */
  mission: "Solve the Unsolved. Advance Collective Prosperity.",

  /** Central idea, shown above the main heading on the home page. */
  idea: "CoCreating Together for Collective Prosperity",

  /**
   * "Who we are" section on /about. Hidden while empty: add real people only.
   * `photo` is a path under /public (e.g. "/team/name.jpg") or null for an initial.
   */
  team: [] as { name: string; role: string; photo: string | null; url?: string }[],

  /** Short early updates shown under "Who we are". Hidden while empty. Newest first. */
  updates: [] as { date: string; text: string }[],

  cta: {
    primaryLabel: "Join",
    secondaryLabel: "Join the WhatsApp Community",
  },

  links: {
    /** Public Notion form, used on /join only as a fallback while NOTION_TOKEN is not set. */
    notionFormUrl: urlSetting("", process.env.NEXT_PUBLIC_NOTION_FORM_URL),
    /** WhatsApp Community invitation. WhatsApp buttons are hidden until this is set. */
    whatsappCommunityUrl: urlSetting("", process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL),
    /** Privacy notice. Defaults to the /privacy page on this site; set the env var to use another URL. */
    privacyNoticeUrl: urlSetting("", process.env.NEXT_PUBLIC_PRIVACY_NOTICE_URL) ?? "/privacy",
    /** Optional: link to published terms of participation. */
    termsUrl: urlSetting("", process.env.NEXT_PUBLIC_TERMS_URL),
  },

  /** Contact email shown in the footer and used as the "Join" fallback. */
  contactEmail: setting("info@sasarjan.com", process.env.NEXT_PUBLIC_CONTACT_EMAIL),

  /** Social profiles, if any. Only add real, verified profiles. */
  social: [] as { label: string; url: string }[],

  /**
   * Production URL (e.g. "https://example.org"). Used for canonical URL,
   * sitemap and robots. Vercel marks preview deployments noindex on its own.
   */
  siteUrl: urlSetting("https://www.sasarjan.com", process.env.NEXT_PUBLIC_SITE_URL),

  /** Copyright start year. Footer shows "2026" or "2026–<current year>". */
  launchYear: 2026,
};

export type SiteConfig = typeof siteConfig;

/** Where "Join" buttons go: the application form on this site. */
export const joinHref: string = "/join";

/**
 * The "Join the Ecosystem" form for the whole SaSarjan ecosystem. The other ecosystem sites can
 * link to it as https://sasarjan.com/ecosystem/join.
 */
export const ecosystemJoinHref = "/ecosystem/join";

/** Lists optional settings that are still missing. Used for the dev-only notice. */
export function missingRequiredConfig(): string[] {
  const missing: string[] = [];
  if (!process.env.NOTION_TOKEN) missing.push("Notion token for the /join form (NOTION_TOKEN)");
  if (!siteConfig.links.whatsappCommunityUrl)
    missing.push("WhatsApp Community URL (NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL)");
  return missing;
}
