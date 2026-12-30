import { siteBrand } from "@/config/brands";
import { siteConfig } from "@/config/site";

/** JSON-LD facts about the organisation and the website, shared by the home page and /ecosystem. */
export function organisationData() {
  const { name, mission, siteUrl, contactEmail, social } = siteConfig;
  if (!siteUrl) return [];
  const url = siteUrl.replace(/\/$/, "");
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${url}/#organization`,
      name,
      ...(siteBrand.hindiName && { alternateName: siteBrand.hindiName }),
      url,
      ...(siteBrand.logo && { logo: new URL(siteBrand.logo.png ?? siteBrand.logo.src, siteUrl).toString() }),
      description: mission,
      ...(contactEmail && { email: contactEmail }),
      ...(social.length > 0 && { sameAs: social.map((s) => s.url) }),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${url}/#website`,
      name,
      url,
      inLanguage: "en-IN",
      publisher: { "@id": `${url}/#organization` },
    },
  ];
}

export function JsonLd({ data }: { data: object[] }) {
  if (data.length === 0) return null;
  return (
    <script
      type="application/ld+json"
      // From our own constants. "<" is escaped so the data can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
