import { SharedFooter } from "@sasarjan/web-core";
import { nav } from "@/config/nav";
import { joinHref, siteConfig } from "@/config/site";
import { shareAProblem } from "@/content/intentions";
import { site } from "@/site.config";
import { HomeLink } from "./Brand";

/**
 * Site footer with the shared SaSarjan ecosystem band (`@sasarjan/web-core`).
 * Pass `condensed` on pages that already show the ecosystem tagline and introduction (/ecosystem).
 */
export function Footer({ condensed = false }: { condensed?: boolean }) {
  const { name, motto, mission, links, contactEmail, social, launchYear, cta } = siteConfig;
  const year = new Date().getFullYear();
  const years = year > launchYear ? `${launchYear}–${year}` : `${launchYear}`;

  const takePart = [
    { label: "Join SaSarjan", href: joinHref },
    shareAProblem,
    links.whatsappCommunityUrl && {
      label: cta.secondaryLabel,
      href: links.whatsappCommunityUrl,
    },
    ...social.map((s) => ({ label: s.label, href: s.url })),
  ].filter(Boolean) as { label: string; href: string }[];

  const legal = [
    { label: "Privacy notice", href: links.privacyNoticeUrl },
    links.termsUrl && { label: "Terms", href: links.termsUrl },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__about">
          <HomeLink />
          <p className="site-footer__name">{motto}</p>
          <p>{mission}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="site-footer__heading">Explore</h2>
          <ul className="site-footer__list">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            <li>
              <a href="/ecosystem">Ecosystem</a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="site-footer__heading">Take part</h2>
          <ul className="site-footer__list">
            {takePart.map((l) => {
              const isEmail = l.href.startsWith("mailto:");
              const isExternal = !isEmail && !l.href.startsWith("/");
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {l.label}
                    {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              );
            })}
            {contactEmail && (
              <li>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <SharedFooter variant="band" site={site} condensed={condensed} />

      <div className="container site-footer__bottom">
        <p>
          © {years} {name}
        </p>
        {legal.length > 0 && (
          <ul className="site-footer__legal">
            {legal.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
