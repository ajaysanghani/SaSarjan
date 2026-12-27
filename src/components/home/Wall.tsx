import { wall } from "@/content/home";
import { shareAProblem } from "@/content/intentions";
import { type Question, questions, stillOpen } from "@/content/questions";
import { joinLink } from "@/content/topics";
import { MoreLink } from "../ui";

const COLUMNS = 3;

/** Splits the notes into columns in reading order, so a phone shows them as one simple list. */
function columns<T>(items: T[]): T[][] {
  const size = Math.ceil(items.length / COLUMNS);
  return Array.from({ length: COLUMNS }, (_, i) => items.slice(i * size, (i + 1) * size));
}

/** The Wall of the Unsolved. Each note is a native <details>: it works by keyboard and without a script. */
export function Wall() {
  const notes = [...questions.map((q) => <Note key={q.id} q={q} />), <BlankNote key="blank" />];
  return (
    <section id="wall" className="wall" aria-labelledby="wall-heading">
      <div className="container">
        <h2 id="wall-heading" className="heading">
          {wall.heading}
        </h2>
        <div className="wall__board">
          {columns(notes).map((column, i) => (
            <div key={i} className="wall__column">
              {column}
            </div>
          ))}
        </div>
        <MoreLink href="/unsolved">{wall.all}</MoreLink>
      </div>
    </section>
  );
}

function Note({ q }: { q: Question }) {
  return (
    <details
      className={`note note--${q.theme.toLowerCase()} reveal`}
      data-track-toggle="question_opened"
      data-track-id={q.id}
    >
      <summary>
        <span className="note__theme">
          {q.theme}
          {!q.who && <span className="note__open">{stillOpen.label}</span>}
        </span>
        <span className="note__question" role="heading" aria-level={3}>
          {q.question}
        </span>
      </summary>
      <div className="note__body">
        {q.who ? (
          <>
            <p>
              <a href={q.who.href}>{q.who.name}</a> is working on this.
            </p>
            <p>You can: {q.youCan}</p>
          </>
        ) : (
          <p>{stillOpen.text}</p>
        )}
        <p>
          <a className="note__help" href={joinLink("offer-help", q.id)}>
            {wall.help}
          </a>
        </p>
      </div>
    </details>
  );
}

function BlankNote() {
  return (
    <div className="note note--blank">
      <h3 className="note__question">{wall.last}</h3>
      <a className="btn btn--secondary" href={shareAProblem.href}>
        {shareAProblem.label}
      </a>
    </div>
  );
}
