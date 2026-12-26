import type { Publication } from "@/types";
export default function PublicationList({ papers }: { papers: Publication[] }) {
  return (
    <div>
      {papers.map((p) => (
        <article className="publication-row" key={p.title}>
          <div className="publication-meta">
            <p className="year">{p.year}</p>
            <p>{p.date}</p>
            <p>{p.venue}</p>
          </div>
          <div>
            <h3>{p.title}</h3>
            {p.authors && <p className="authors">{p.authors}</p>}
            {p.note && <p className="note">{p.note}</p>}
            {p.certificatePath && (
              <a
                className="text-link"
                href={p.certificatePath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View certificate for ${p.title}`}
              >
                View certificate ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
