import { ShieldCheck } from "lucide-react";
import { JoinForm } from "@/components/JoinForm";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/config/site";
import { joinGroups, notSure } from "@/content/intentions";
import { joinPage, under18 } from "@/content/join-form";
import { pageMetadata } from "@/lib/metadata";
import { notionConfigured } from "@/lib/notion";

export const metadata = pageMetadata("join");

export default function JoinPage() {
  const { contactEmail, links } = siteConfig;

  return (
    <PageShell>
      <section className="container opening">
        <h1 className="opening__heading">{joinPage.heading}</h1>
        <p className="opening__text">{joinPage.text}</p>
      </section>

      <section className="container choice" aria-labelledby="choice-heading">
        <h2 id="choice-heading" className="heading">
          {joinPage.choice}
        </h2>
        <div className="choice__groups">
          {joinGroups.map((group) => (
            <div key={group.heading}>
              <h3 className="small-heading">{group.heading}</h3>
              <ul className="lines">
                {group.items.map((item) => (
                  <li key={item.text}>
                    <a href={item.href}>{item.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="choice__last">
          <a href={notSure.href}>{notSure.text}</a>
        </p>
      </section>

      <section id="form" className="join-page">
        <div className="container join-layout">
          <div className="join-main">
            <header className="join-header">
              <h2 className="join-header__heading">{joinPage.form.heading}</h2>
              <p className="section__lead">{joinPage.form.lead}</p>
              <p className="join-under18">{under18}</p>
            </header>

            {notionConfigured() ? (
              <JoinForm contactEmail={contactEmail} />
            ) : (
              // Without storage the form could not save anything, so it is not shown at all.
              <div className="join-alert" role="note">
                <p className="join-alert__title">The application form is being set up.</p>
                {links.notionFormUrl ? (
                  <p>
                    In the meantime, please <a href={links.notionFormUrl}>apply here</a>.
                  </p>
                ) : (
                  contactEmail && (
                    <p>
                      In the meantime, please email{" "}
                      <a href={`mailto:${contactEmail}?subject=${encodeURIComponent("Joining SaSarjan")}`}>
                        {contactEmail}
                      </a>{" "}
                      and tell us a little about yourself.
                    </p>
                  )
                )}
              </div>
            )}
          </div>

          <aside className="join-aside" aria-labelledby="join-next-heading">
            <h2 id="join-next-heading" className="join-aside__heading">
              {joinPage.next.heading}
            </h2>
            <ol className="join-aside__steps">
              {joinPage.next.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="join-aside__privacy">
              <ShieldCheck aria-hidden="true" focusable="false" />
              <span>{joinPage.privacy}</span>
            </p>
            {contactEmail && (
              <p className="join-aside__contact">
                Questions? <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </p>
            )}
            {links.whatsappCommunityUrl && (
              <p className="join-aside__contact">
                <a href={links.whatsappCommunityUrl}>{siteConfig.cta.secondaryLabel}</a>
              </p>
            )}
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
