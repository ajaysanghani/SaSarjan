import { PageShell } from "@/components/PageShell";
import { EndStep } from "@/components/ui";

export default function NotFound() {
  return (
    <PageShell>
      <section className="container opening">
        <h1 className="opening__heading">This page is not here.</h1>
        <p className="opening__text">It may have moved when we rebuilt the site. The home page is a good place to begin again.</p>
      </section>
      <EndStep button={{ label: "Go to the home page", href: "/" }} />
    </PageShell>
  );
}
