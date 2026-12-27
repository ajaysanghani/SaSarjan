import { PageShell } from "@/components/PageShell";
import { privacySections, privacyUpdated } from "@/content/privacy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("privacy");

export default function PrivacyPage() {
  return (
    <PageShell className="join-page">
      <article className="container privacy">
        <h1 className="join-header__heading">Privacy notice</h1>
        <p className="section__lead">Last updated: {privacyUpdated}</p>
        {privacySections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {s.list && (
              <ul>
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {s.note && <p>{s.note}</p>}
          </section>
        ))}
      </article>
    </PageShell>
  );
}
