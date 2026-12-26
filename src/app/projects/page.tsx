import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { ProjectLinks } from "@/components/site/project-links";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = {
  title: "Projects",
  description: "Apps, tools, and experiments by Tosin Ogunjobi.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="wrap">
      <div className="page-head">
        <h1>Projects</h1>
        <Link className="lnk" href="/">
          Back home
        </Link>
      </div>
      {DATA.projects.map((p) => (
        <Reveal key={p.title} className="row">
          <p className="row-when">{p.dates.replace(" - ", " to ").replace("Present", "present")}</p>
          <div>
            <div className="proj-title">
              {"logo" in p && <Image src={p.logo} alt="" width={96} height={96} />}
              <h2>{p.title}</h2>
            </div>
            <p>{p.description}</p>
            <ul className="chips">
              {p.technologies.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <ProjectLinks links={p.links} project={p.title} />
          </div>
        </Reveal>
      ))}
    </main>
  );
}
