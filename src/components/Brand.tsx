import Image from "next/image";
import { getBrand } from "@/config/brands";

/** A brand's logo at a fixed height, or its name in type while it has no logo (src/config/brands.ts). */
export function Brand({ id, priority = false }: { id: string; priority?: boolean }) {
  const { logo, name } = getBrand(id);
  if (!logo) return <span className="brand brand--name">{name}</span>;
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      priority={priority}
      unoptimized={logo.src.endsWith(".svg")}
      sizes="220px"
      className="brand brand--logo"
    />
  );
}

/** The site's own brand, linked to the home page. */
export function HomeLink({ priority = false }: { priority?: boolean }) {
  return (
    <a href="/" className="home-link" aria-label="SaSarjan, home">
      <Brand id="sasarjan" priority={priority} />
    </a>
  );
}
