import { experience, products, sectionTitles, type ShowcaseRecord } from "@/content/site";

/** A dated entry shows its period and role; one without them shows its address. */
function rowDetails({ period, role, link }: ShowcaseRecord): string[] {
  const dated = [period, role].filter((detail) => detail !== undefined);
  if (dated.length > 0) return dated;
  return link ? [link.label] : [];
}

function SummaryList({ id, title, showcases }: { id: string; title: string; showcases: ShowcaseRecord[] }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      <ul>
        {showcases.map((showcase) => (
          <li key={showcase.id}>
            <a href={`#${showcase.id}`} style={{ "--row-color": showcase.rowColor, "--row-ink": showcase.rowInk }}>
              <b>{showcase.name}</b>
              {rowDetails(showcase).map((detail) => (
                <span key={detail}>{detail}</span>
              ))}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Summary() {
  return (
    <div className="wrap summary">
      <SummaryList id="experience" title={sectionTitles.experience} showcases={experience} />
      <SummaryList id="products" title={sectionTitles.products} showcases={products} />
    </div>
  );
}
