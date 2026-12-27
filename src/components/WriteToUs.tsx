import { mailLink } from "@/lib/mail";

/** What a visitor sees while a form has nowhere to save: a ready-started email that works today. */
export function WriteToUs({ email, subject, details }: { email: string; subject: string; details: string[] }) {
  return (
    <div className="write-to-us">
      <h2 className="small-heading">Write to us by email</h2>
      <p>The button opens an email that is already begun. Fill in what you can, and send it. Please include:</p>
      <ul className="bullets">
        {details.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <p className="write-to-us__action">
        <a className="btn btn--primary" href={mailLink(email, subject, details)}>
          Write an email
        </a>
      </p>
      <p className="small">
        If nothing opens, write to <strong>{email}</strong> with the subject “{subject}”.
      </p>
    </div>
  );
}
