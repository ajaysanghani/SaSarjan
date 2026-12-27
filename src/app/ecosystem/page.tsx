import type { Metadata } from "next";
import { IntroductionPage, introductionContent, introductionMetadata } from "@sasarjan/web-core";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/config/site";
import { JsonLd, organisationData } from "@/lib/structured-data";
import { site } from "@/site.config";

// The page's hero headline, from the shared package.
const title = `SaSarjan — ${introductionContent.hero?.headline ?? introductionMetadata.title}`;
const { description } = introductionMetadata;

export const metadata: Metadata = {
  title,
  description,
  ...(siteConfig.siteUrl && { alternates: { canonical: "/ecosystem" } }),
  // Replaces the home page's share preview, which the root layout would otherwise pass down. The
  // share image comes from ./opengraph-image.tsx and ./twitter-image.tsx.
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "SaSarjan",
    title,
    description,
    ...(siteConfig.siteUrl && { url: "/ecosystem" }),
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function EcosystemPage() {
  return (
    // The page already shows the tagline and introduction, so the footer band is condensed.
    <PageShell condensedFooter>
      <JsonLd data={organisationData()} />
      <IntroductionPage site={site} as="div" />
    </PageShell>
  );
}
