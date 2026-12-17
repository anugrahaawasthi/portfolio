import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ImageGrid } from "@/components/ImageGrid";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { ProjectDetailHero } from "@/components/ProjectDetailHero";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.year ? `${project.title} — ${project.year}` : project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const allIdx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[allIdx - 1] ?? null;
  const next = projects[allIdx + 1] ?? null;

  return (
    <>
      {/* Back link */}
      <div className="container-pad pt-14">
        <FadeIn from="none" delay={0.05}>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[11px] font-mono text-muted hover:text-accent transition-colors duration-200 group"
          >
            <ArrowLeft size={12} className="transition-transform duration-200 group-hover:-translate-x-1" />
            All work
          </Link>
        </FadeIn>
      </div>

      {/* Hero title with scroll parallax (client component) */}
      <ProjectDetailHero project={project} />

      {/* Image grid */}
      <section className="container-pad pb-16">
        {project.images.length > 0 ? (
          <FadeIn distance={14} delay={0.1}>
            <ImageGrid images={project.images} showHero isProtected={project.protected} />
          </FadeIn>
        ) : (
          <FadeIn>
            <div className="py-20 text-center border border-white/[0.05] rounded-sm">
              <p className="text-[10px] font-mono text-accent/40 tracking-[0.45em] uppercase mb-3">No images yet</p>
              <p className="text-sm font-mono text-muted/50">Upload photos to this series in Cloudinary and run <span className="text-accent/60">npm run sync</span>.</p>
            </div>
          </FadeIn>
        )}
      </section>

      {/* Description + metadata */}
      <section className="container-pad pb-24">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
          <FadeIn distance={18} delay={0.05}>
            <aside className="space-y-6">
              {[
                ...(project.year     ? [{ label: "Year",     value: project.year }]     : []),
                ...(project.location ? [{ label: "Location", value: project.location }] : []),
                ...(project.gear     ? [{ label: "Gear",     value: project.gear }]     : []),
                { label: "Series",  value: `${project.images.length} frames` },
              ].map((row) => (
                <div key={row.label}>
                  <p className="text-[9px] font-mono text-muted/55 tracking-[0.45em] uppercase mb-1.5">
                    {row.label}
                  </p>
                  <p className="text-sm font-mono text-foreground/75">{row.value}</p>
                </div>
              ))}
              <div>
                <p className="text-[9px] font-mono text-muted/55 tracking-[0.45em] uppercase mb-3">
                  Tags
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono uppercase tracking-wider text-accent/50 border border-accent/12 px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </FadeIn>

          <FadeIn distance={18} delay={0.15}>
            <div>
              <p className="text-[9px] font-mono text-muted/55 tracking-[0.45em] uppercase mb-5">Story</p>
              {project.description ? (
                <p className="text-base text-foreground/70 leading-relaxed">{project.description}</p>
              ) : (
                <p className="text-sm font-mono text-muted/35 italic">No description yet.</p>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Prev / Next */}
      {(prev || next) && (
        <>
          <div className="container-pad">
            <hr className="divider" />
          </div>
          <section className="container-pad py-16">
            <FadeInStagger stagger={0.1} className="flex items-stretch justify-between gap-4">
              {prev ? (
                <FadeInItem>
                  <Link
                    href={`/work/${prev.slug}`}
                    className="group flex flex-col gap-2 p-5 border border-white/[0.07] hover:border-accent/25 transition-all duration-300 hover:bg-accent/[0.025] rounded-sm flex-1"
                  >
                    <div className="flex items-center gap-2 text-[9px] font-mono text-muted/55 uppercase tracking-[0.3em]">
                      <ArrowLeft size={10} className="transition-transform duration-200 group-hover:-translate-x-1" />
                      Previous
                    </div>
                    <div className="flex gap-4 items-center mt-1">
                      <div className="relative w-14 h-14 overflow-hidden rounded-sm shrink-0">
                        <Image src={prev.coverImage} alt={prev.title} fill className="object-cover" sizes="56px" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-foreground/80 group-hover:text-accent transition-colors duration-200">
                          {prev.title}
                        </p>
                        {prev.location && <p className="text-[10px] font-mono text-muted/45 mt-0.5">{prev.location}</p>}
                      </div>
                    </div>
                  </Link>
                </FadeInItem>
              ) : <div className="flex-1" />}

              {next && (
                <FadeInItem>
                  <Link
                    href={`/work/${next.slug}`}
                    className="group flex flex-col gap-2 p-5 border border-white/[0.07] hover:border-accent/25 transition-all duration-300 hover:bg-accent/[0.025] rounded-sm flex-1 text-right items-end"
                  >
                    <div className="flex items-center justify-end gap-2 text-[9px] font-mono text-muted/55 uppercase tracking-[0.3em]">
                      Next
                      <ArrowRight size={10} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                    <div className="flex gap-4 items-center flex-row-reverse mt-1">
                      <div className="relative w-14 h-14 overflow-hidden rounded-sm shrink-0">
                        <Image src={next.coverImage} alt={next.title} fill className="object-cover" sizes="56px" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-foreground/80 group-hover:text-accent transition-colors duration-200 text-right">
                          {next.title}
                        </p>
                        {next.location && <p className="text-[10px] font-mono text-muted/45 mt-0.5 text-right">{next.location}</p>}
                      </div>
                    </div>
                  </Link>
                </FadeInItem>
              )}
            </FadeInStagger>
          </section>
        </>
      )}
    </>
  );
}
