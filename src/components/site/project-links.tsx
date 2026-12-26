type Item = { type: string; href: string };

export function ProjectLinks({ links, project }: { links: readonly Item[]; project: string }) {
  return (
    <div className="proj-links">
      {links.map((l) => (
        <a key={l.type} className="btn" href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${project}: ${l.type}`}>
          {l.type}
        </a>
      ))}
    </div>
  );
}
