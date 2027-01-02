import "server-only";
import { defineSiteConfig } from "@sasarjan/web-core/config";
import { nav } from "@/config/nav";
import { ecosystemJoinHref, joinHref, siteConfig } from "@/config/site";
import { shareAProblem } from "@/content/intentions";

const { contactEmail, launchYear, links, social } = siteConfig;

/**
 * Shared SaSarjan ecosystem footer and /ecosystem page settings (`@sasarjan/web-core`).
 *
 * Where to change this site's own footer content:
 * - links beside the logo: the menu, `src/config/nav.ts`
 * - "Take part" links and the tagline: here
 * - WhatsApp invite line: here, with `labels: { communityText: "…" }` (the family's line until then)
 * - email, privacy and terms addresses, social profiles, launch year: `src/config/site.ts`
 * The design, the other logos, the Bharat SaSarjan banner and the WhatsApp link come from web-core.
 *
 * Server code only: the config module bundles zod.
 * `siteName` is deliberately unset: it defaults to "SaSarjan", which is also this site's name.
 *
 * `cocreator` points "Become a CoCreator" and the /ecosystem pathway actions at /ecosystem/join,
 * which shows the form, or a ready-started email while NOTION_TOKEN is not set.
 */
export const site = defineSiteConfig({
  siteId: "sasarjan",
  cocreator: { href: ecosystemJoinHref },
  footer: {
    // The first six links stand beside the logo. The rest go under "More", in these groups.
    siteLinks: [
      { heading: "Explore", links: nav.map(({ label, href }) => ({ label, href })) },
      {
        heading: "Take part",
        links: [
          { label: "Join SaSarjan", href: joinHref },
          shareAProblem,
          ...social.map(({ label, url }) => ({ label, href: url })),
        ],
      },
    ],
    contactEmail,
    // Paths on this site or https:// addresses. Anything else, such as http://, stops the build.
    policyLinks: [
      { label: "Privacy notice", href: links.privacyNoticeUrl },
      ...(links.termsUrl ? [{ label: "Terms", href: links.termsUrl }] : []),
    ],
    launchYear,
  },
  // The line under this site's logo in the footer. The other six taglines come from web-core.
  ecosystem: {
    overrides: { sasarjan: { tagline: "co·creating prosperity" } },
  },
  introduction: {
    // On /ecosystem, after "Become a CoCreator": this site's own call to action.
    ctas: [{ label: "Join SaSarjan", href: joinHref, variant: "primary" }],
  },
});
