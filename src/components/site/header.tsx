import Link from "next/link";
import { DATA } from "@/data/resume";

export function Header() {
  return (
    <header className="bar">
      <div className="bar-in">
        <Link className="mark" href="/">
          {DATA.name}
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/#work">Work</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <div className="pills">
          {DATA.contact.social.map((s) => (
            <a key={s.name} className="pill" href={s.url} target="_blank" rel="noopener noreferrer">
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
