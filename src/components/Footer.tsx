import { SharedFooter } from "@sasarjan/web-core";
import { site } from "@/site.config";

/**
 * The shared SaSarjan footer with this site's logo and links, which are set in `src/site.config.ts`.
 * `condensed` is for /ecosystem: it leaves out the link to that same page.
 */
export function Footer({ condensed = false }: { condensed?: boolean }) {
  return <SharedFooter variant="lean" site={site} condensed={condensed} />;
}
