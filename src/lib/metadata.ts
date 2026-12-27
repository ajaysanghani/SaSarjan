import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getPage } from "@/content/pages";
import { shareSize } from "./share-size";

/** Title, description, canonical URL and share preview for a page in src/content/pages.ts. */
export function pageMetadata(id: string): Metadata {
  const page = getPage(id);
  const { name, siteUrl } = siteConfig;
  const title = id === "home" || page.title.includes(name) ? page.title : `${page.title} | ${name}`;
  const { description } = page;
  const images = [{ url: `/share/${id}`, ...shareSize, alt: `${name}: ${page.share}` }];
  return {
    title,
    description,
    ...(siteUrl && { alternates: { canonical: page.path } }),
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: name,
      title,
      description,
      images,
      ...(siteUrl && { url: page.path }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** The page's full address, for sharing. */
export function pageUrl(path: string): string {
  return new URL(path, siteConfig.siteUrl ?? "https://www.sasarjan.com").toString();
}
