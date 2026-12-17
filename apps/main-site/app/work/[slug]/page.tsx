import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { GROUPS, projects } from "@/data/projects";
import { PageWrapper } from "@/components/PageWrapper";
import { ProjectCard } from "@/components/ProjectCard";
import { Rich, plain } from "@/components/Rich";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: plain(project.summary),
  };
}

function Section({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border pt-5">
      <h2 className="label">
        <b>{n}</b> · {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="acc mt-[0.05em] shrink-0" aria-hidden>
            ›
          </span>
          <span>
            <Rich text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const group = GROUPS.find((g) => g.id === project.group);
  const others = projects
    .filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.group === project.group) - Number(a.group === project.group))
    .slice(0, 2);

  const sections: { title: string; body: React.ReactNode }[] = [
    { title: "Problem", body: <p><Rich text={project.problem} /></p> },
    { title: "What I built", body: <Bullets items={project.built} /> },
  ];
  if (project.decisions.length > 0) {
    sections.push({ title: "Key decisions", body: <Bullets items={project.decisions} /> });
  }
  sections.push({ title: "Status", body: <p><Rich text={project.statusNote} /></p> });

  return (
    <PageWrapper>
      {/* Back link */}
      <div className="container-pad pt-12">
        <Link href="/work" className="link label normal-case tracking-[0.04em]">
          ← all projects
        </Link>
      </div>

      {/* Header */}
      <section className="container-pad pt-8 pb-12">
        <p className="label flex flex-wrap gap-x-3 gap-y-1 normal-case tracking-[0.04em]">
          <i>{project.status}</i>
          <span>
            <Rich text={project.context} />
          </span>
          {group && <span>{group.label}</span>}
        </p>
        <h1 className="mt-4 max-w-4xl leading-[1.02]" style={{ fontSize: "clamp(36px, 6vw, 72px)" }}>
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          <Rich text={project.summary} />
        </p>
      </section>

      {/* Content */}
      <section className="container-pad pb-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr] md:gap-16">
          <div className="space-y-10">
            {sections.map((s, i) => (
              <Section key={s.title} n={String(i + 1).padStart(2, "0")} title={s.title}>
                {s.body}
              </Section>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 md:pt-5">
            <div>
              <p className="label">Stack</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-2.5 py-0.5 text-[12px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="label">Code</p>
              <div className="mt-3 flex flex-col items-start gap-3">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-acc"
                  >
                    GitHub ↗
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    Live ↗
                  </a>
                )}
                {project.links.repos?.map((r) => (
                  <a
                    key={r.href}
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-acc"
                  >
                    {r.label} ↗
                  </a>
                ))}
                {!project.links.github && !project.links.live && !project.links.repos?.length && (
                  <p className="text-sm text-muted">{project.linkNote ?? "No public link"}</p>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* More projects */}
      {others.length > 0 && (
        <section className="container-pad pb-12">
          <h2 className="text-[28px]">More work</h2>
          <div className="card-grid mt-6">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}
    </PageWrapper>
  );
}
