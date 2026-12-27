import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { pages } from "@/content/pages";

export const dynamic = "force-static";

/** Every page in src/content/pages.ts, plus the shared /ecosystem page. Empty without a production URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = siteConfig;
  if (!siteUrl) return [];
  return [...pages, { path: "/ecosystem", priority: 0.5 }].map(({ path, priority }) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
