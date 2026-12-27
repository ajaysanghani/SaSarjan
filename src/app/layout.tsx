import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { SiteBehaviours } from "@/components/SiteBehaviours";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import "@sasarjan/web-core/styles.css"; // shared footer band and /ecosystem page; before the site's CSS
import "./globals.css";
import "./pages.css";
import "./visuals.css";

// Self-hosted by Next.js at build time: no render-blocking request to Google Fonts.
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });
const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-source-serif",
  display: "swap",
});

/** Offers open and close by date, so every page refreshes itself each hour without a deployment. */
export const revalidate = 3600;

const { siteUrl, name } = siteConfig;

export const metadata: Metadata = {
  // Index only once the production domain is configured, so preview deployments stay out of search.
  robots: siteUrl ? { index: true, follow: true } : { index: false, follow: false },
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  applicationName: name,
  ...pageMetadata("home"),
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

/** Without JavaScript, everything a script would open is already open. */
const noScriptCss = `
  .js-only { display: none !important; }
  .nojs-show { display: revert !important; }
  details.reveal::details-content { content-visibility: visible; block-size: auto; }
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" id="top" className={`${inter.variable} ${serif.variable}`}>
      <body>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptCss }} />
        </noscript>
        {children}
        <SiteBehaviours />
      </body>
    </html>
  );
}
