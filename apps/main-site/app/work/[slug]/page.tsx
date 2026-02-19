import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { PageWrapper } from "@/components/PageWrapper";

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
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <PageWrapper>
      {/* Back link */}
      <div className="container-pad pt-14 pb-0">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors duration-200 group"
        >
          <ArrowLeft
            size={14}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          All projects
        </Link>
      </div>

      {/* Hero */}
      <section className="container-pad pt-10 pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3 font-medium">
              {project.category} · {project.year}
            </p>
            <h1 className="font-serif font-black text-5xl md:text-7xl leading-[0.9] tracking-tight">
              {project.title}
            </h1>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 shrink-0">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-sm font-medium border border-foreground/20 hover:border-foreground px-5 py-2.5 rounded-full transition-all duration-200 hover:bg-foreground hover:text-background"
              >
                Live site
                <ExternalLink size={13} />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors duration-200"
              >
                <Github size={15} />
                Source
              </a>
            )}
          </div>
        </div>

        {/* Cover image */}
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-surface rounded-sm">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1120px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Content */}
      <section className="container-pad pb-24">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16">
          {/* Description */}
          <div>
            <p className="text-lg text-muted leading-relaxed mb-8">
              {project.description}
            </p>
            {project.longDescription && (
              <div className="prose prose-neutral max-w-none">
                {project.longDescription.split("\n\n").map((para, i) => (
                  <p key={i} className="text-base text-muted leading-relaxed mb-5">
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted mb-3">Year</p>
              <p className="text-sm font-medium">{project.year}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted mb-3">Category</p>
              <p className="text-sm font-medium">{project.category}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-muted mb-3">Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] uppercase tracking-wider text-muted border border-border px-2 py-0.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            {(project.links.live || project.links.github) && (
              <div>
                <p className="text-[10px] uppercase tracking-wider text-muted mb-3">Links</p>
                <div className="flex flex-col gap-2">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted hover:text-foreground transition-colors duration-200 flex items-center gap-1.5"
                    >
                      Live site ↗
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted hover:text-foreground transition-colors duration-200 flex items-center gap-1.5"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Additional images */}
        {project.images && project.images.length > 1 && (
          <div className="mt-16 space-y-4">
            <p className="text-[10px] uppercase tracking-wider text-muted mb-6">Gallery</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.images.slice(1).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[4/3] overflow-hidden bg-surface rounded-sm"
                >
                  <Image
                    src={img}
                    alt={`${project.title} — screenshot ${i + 2}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ─── More projects ──────────────────────────────────────── */}
      {others.length > 0 && (
        <>
          <div className="container-pad">
            <hr className="divider" />
          </div>
          <section className="container-pad py-20">
            <h2 className="font-serif font-bold text-2xl mb-10">More Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {others.map((p, i) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface rounded-sm">
                    <Image
                      src={p.coverImage}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <h3 className="font-serif font-bold text-xl group-hover:text-accent transition-colors duration-200">
                      {p.title}
                    </h3>
                    <span className="text-xs text-muted">{p.year}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </PageWrapper>
  );
}

