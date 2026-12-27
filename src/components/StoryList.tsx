import { getBrand } from "@/config/brands";
import { visibleStories } from "@/content/stories";

/** "What people did". Renders nothing until a story has permission. */
export function StoryList({ initiative }: { initiative?: string }) {
  const stories = visibleStories(initiative);
  if (stories.length === 0) return null;
  return (
    <section className="container band" aria-labelledby="stories-heading">
      <h2 id="stories-heading" className="heading">
        What people did
      </h2>
      <ul className="stories">
        {stories.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>
              {s.problem} {s.whatPeopleDid} {s.whatChanged}
            </p>
            <p className="checked">{[getBrand(s.initiative).name, s.date].filter(Boolean).join(", ")}</p>
            <a href={s.link}>Read the whole story</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
