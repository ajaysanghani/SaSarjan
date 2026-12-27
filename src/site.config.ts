import "server-only";
import { defineSiteConfig } from "@sasarjan/web-core/config";
import { nav } from "@/config/nav";
import { ecosystemJoinHref, joinHref, siteConfig } from "@/config/site";

const { launchYear } = siteConfig;

/**
 * Shared SaSarjan ecosystem footer and /ecosystem page settings (`@sasarjan/web-core`).
 * Server code only: the config module bundles zod.
 *
 * Deliberately unset:
 * - `siteName`: defaults to "SaSarjan", which is also this site's name.
 * - `footer.contactEmail`: whether team@sasarjan.com becomes the shared contact is still open.
 *
 * `cocreator` points "Become a CoCreator" and the /ecosystem pathway actions at /ecosystem/join,
 * which shows the form, or a ready-started email while NOTION_TOKEN is not set.
 */
export const site = defineSiteConfig({
  siteId: "sasarjan",
  cocreator: { href: ecosystemJoinHref },
  footer: {
    // Shown only by the `full` variant. This site renders `band` inside its own footer.
    siteLinks: [
      {
        heading: "Explore",
        links: [...nav.map(({ label, href }) => ({ label, href })), { label: "Join SaSarjan", href: joinHref }],
      },
    ],
    // No policy links: the site's own footer shows the privacy and terms links, and `band` doesn't.
    // (Passing the env-configured URLs here would also fail the build if one were plain http:.)
    policyLinks: [],
    launchYear,
  },
  introduction: {
    // On /ecosystem, after "Become a CoCreator": this site's own call to action.
    ctas: [{ label: "Join SaSarjan", href: joinHref, variant: "primary" }],
  },
});
