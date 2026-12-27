import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";

type Props = {
  /** Destination. Nothing is rendered when it is null. */
  href: string | null;
  label: string;
  variant?: "primary" | "secondary" | "light" | "quiet";
  /** Analytics event sent on click, and its id. */
  event?: "initiative_visited" | "program_button";
  eventId?: string;
};

/**
 * Button-styled link. All links open in the same tab, so the Back button always works. The arrow
 * points up and out when the link leaves this site; `mailto:` links open the visitor's email app.
 */
export function CtaLink({ href, label, variant = "primary", event, eventId }: Props) {
  if (!href) return null;
  const isEmail = href.startsWith("mailto:");
  const Icon = isEmail ? Mail : href.startsWith("/") || href.startsWith("#") ? ArrowRight : ArrowUpRight;
  return (
    <a className={`btn btn--${variant}`} href={href} data-track={event} data-track-id={eventId}>
      {label}
      <Icon className="btn__icon" aria-hidden="true" focusable="false" />
      {isEmail && <span className="sr-only">(opens your email app)</span>}
    </a>
  );
}
