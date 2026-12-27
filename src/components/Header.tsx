import { ChevronDown, Menu } from "lucide-react";
import { nav } from "@/config/nav";
import { joinHref, siteConfig } from "@/config/site";
import { HomeLink } from "./Brand";
import { CtaLink } from "./CtaLink";

/** Menus are native <details>, so they work by keyboard and without JavaScript. */
export function Header() {
  const { primaryLabel } = siteConfig.cta;
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <HomeLink priority />

        <nav className="site-nav" aria-label="Main">
          <ul className="site-nav__list">
            {nav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <details className="site-nav__group" data-menu="" name="main-menu">
                    <summary className="site-nav__link">
                      {item.label}
                      <ChevronDown className="site-nav__chevron" aria-hidden="true" focusable="false" />
                    </summary>
                    <ul className="site-nav__sub">
                      <li>
                        <a href={item.href}>{item.ownLabel ?? item.label}</a>
                      </li>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <a href={item.href} className="site-nav__link">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__cta">
          <CtaLink href={joinHref} label={primaryLabel} />
        </div>

        <details className="mobile-nav" data-menu="">
          <summary className="mobile-nav__toggle">
            <Menu aria-hidden="true" focusable="false" />
            <span className="sr-only">Menu</span>
          </summary>
          <nav className="mobile-nav__panel" aria-label="Main">
            <ul className="mobile-nav__list">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="mobile-nav__link">
                    {item.label}
                  </a>
                  {item.children && (
                    <ul className="mobile-nav__sub">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <CtaLink href={joinHref} label={primaryLabel} />
          </nav>
        </details>
      </div>
    </header>
  );
}
