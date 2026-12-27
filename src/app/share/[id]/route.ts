import { getPage, pages } from "@/content/pages";
import { renderShareImage } from "@/lib/share-image";

/** Share images for every page in src/content/pages.ts, drawn once when the site is built. */
export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => pages.map(({ id }) => ({ id }));

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return renderShareImage(getPage((await params).id).share);
}
