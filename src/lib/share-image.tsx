import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteBrand } from "@/config/brands";
import { siteConfig } from "@/config/site";
import { shareSize } from "./share-size";

/** Colours for share images, the same as in globals.css (images cannot read CSS). */
export const shareColours = { accent: "#b61c67", accentStrong: "#961556", soft: "#fbe9f2", text: "#2a1621", muted: "#5e4a56" };

/** The logo from brands.ts at a fixed height, or the name in type. An SVG logo needs its PNG copy here. */
export async function shareBrandMark(height = 120) {
  const { logo, name } = siteBrand;
  const src = logo?.png ?? logo?.src;
  const type = src && { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg" }[src.split(".").pop() ?? ""];
  if (!logo || !src || !type) {
    return <div style={{ fontSize: height * 0.45, fontWeight: 700, color: shareColours.accentStrong }}>{name}</div>;
  }
  const file = await readFile(path.join(process.cwd(), "public", src));
  return (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img src={`data:${type};base64,${file.toString("base64")}`} height={height} width={(height * logo.width) / logo.height} />
  );
}

/** A share card: the logo, one line in large type, and the motto. */
export async function renderShareImage(words: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          background: "#ffffff",
          borderTop: `20px solid ${shareColours.accent}`,
          color: shareColours.text,
        }}
      >
        <div style={{ display: "flex" }}>{await shareBrandMark()}</div>
        <div style={{ fontSize: words.length > 60 ? 66 : 80, fontWeight: 700, lineHeight: 1.12, maxWidth: 1040 }}>
          {words}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: shareColours.muted }}>
          <span>{siteConfig.motto}</span>
          <span style={{ color: shareColours.accentStrong }}>sasarjan.com</span>
        </div>
      </div>
    ),
    shareSize,
  );
}
