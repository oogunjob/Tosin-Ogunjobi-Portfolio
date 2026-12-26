import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { CareerChain } from "@/components/site/career-chain";
import { Hero } from "@/components/site/hero";
import { CompassArt, HrznArt, OdysseyArt } from "@/components/site/project-art";
import { ProjectLinks } from "@/components/site/project-links";
import { Reveal, Section } from "@/components/site/reveal";
import { Spine } from "@/components/site/spine";
import { Stack } from "@/components/site/stack";

const GithubContributions = dynamic(
  () => import("@/components/github-calendar").then((m) => m.GithubContributions),
  { ssr: false, loading: () => <div className="cal-wait" /> }
);

const ART: Record<string, { className: string; node: React.ReactNode }> = {
  Compass: { className: "art-compass", node: <CompassArt /> },
  Odyssey: { className: "art-odyssey", node: <OdysseyArt /> },
  HRZN: { className: "art-hrzn", node: <HrznArt /> },
};

export default function Page() {
  return (
    <main className="wrap has-spine">
      <Spine />
      <Hero />
      <CareerChain />

      <Section id="about" title="About">
        <Reveal className="prose-block">
          {DATA.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      </Section>

      <Section id="work" title="Work" tag="Microsoft, 2020 to now">
        {DATA.work.map((job) => (
          <Reveal key={job.title} className="job">
            <div className="job-when">
              <span className="logo">
                <Image src={job.logoUrl} alt={job.company} width={64} height={64} />
              </span>
              <span>
                {job.start}
                <b>{job.end}</b>
              </span>
            </div>
            <div>
              <h3>{job.title}</h3>
              <p className="job-org">{job.company}</p>
              <ul>
                {job.contributions.map((c, i) => (
                  <li key={c} style={{ "--i": i } as React.CSSProperties}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </Section>

      <Section id="projects" title="Projects" tag="Shipped and in progress">
        <Reveal className="projects">
          {DATA.projects
            .filter((p) => p.active)
            .map((p) => (
              <article className="proj" key={p.title}>
                <div className={`proj-art ${ART[p.title]?.className ?? ""}`}>{ART[p.title]?.node}</div>
                <div className="proj-body">
                  <div className="proj-title">
                    {"logo" in p && <Image src={p.logo} alt="" width={96} height={96} />}
                    <h3>{p.title}</h3>
                  </div>
                  <p className="proj-when">
                    {"kind" in p && `${p.kind}, `}
                    {p.dates.replace(" - Present", " to present")}
                  </p>
                  <p>{p.description}</p>
                  <ul className="chips">
                    {p.technologies.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <ProjectLinks links={p.links} project={p.title} />
                </div>
              </article>
            ))}
        </Reveal>
        <Link className="lnk all-projects" href="/projects">
          See all projects
        </Link>
      </Section>

      <Section id="stack" title="Stack">
        <Stack />
      </Section>

      <Section id="education" title="Education">
        <Reveal className="edu">
          {DATA.education.map((e) => (
            <div key={e.school}>
              <span className="logo logo-lg">
                <Image src={e.logoUrl} alt={e.school} width={96} height={96} />
              </span>
              <div>
                <h3>{e.school}</h3>
                <p>
                  {e.start} to {e.end}
                </p>
                <p>{e.degree}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section id="commits" title="Commits" tag="Live from GitHub">
        <a
          className="commits-link"
          href="https://github.com/oogunjob"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View my GitHub profile"
        >
          <GithubContributions />
        </a>
      </Section>

      <Section id="contact" title="Contact">
        <Reveal className="contact-grid">
          <div>
            <p>
              Open to roles, project collaborations, and conversations about Bitcoin or distributed systems. Email is the
              best way to reach me.
            </p>
            <a className="mailto" href={`mailto:${DATA.contact.email}`}>
              {DATA.contact.email}
            </a>
          </div>
          <div className="socials">
            {DATA.contact.social.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">
                <span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" width={20} height={20} />
                  {s.name}
                </span>
                <em>{s.handle}</em>
              </a>
            ))}
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
