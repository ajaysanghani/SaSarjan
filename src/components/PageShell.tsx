import { Footer } from "./Footer";
import { Header } from "./Header";

/** Skip link, header, main and footer: the frame of every page. */
export function PageShell({
  children,
  className,
  condensedFooter,
}: {
  children: React.ReactNode;
  className?: string;
  condensedFooter?: boolean;
}) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className={className}>
        {children}
      </main>
      <Footer condensed={condensedFooter} />
    </>
  );
}
