import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { photos } from "@/data/photos";
import { ProjectCard } from "@/components/ProjectCard";
import { PageWrapper } from "@/components/PageWrapper";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);
  const featuredPhotos = photos.filter((p) => p.featured).slice(0, 3);

  return (
    <PageWrapper>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="container-pad min-h-[92vh] flex flex-col justify-end pb-24 pt-28">
        <FadeIn delay={0.05} from="none">
          <p className="text-xs uppercase tracking-[0.35em] text-muted mb-8 font-medium">
            Software Engineer · Visual Storyteller · Philadelphia
          </p>
        </FadeIn>

        <FadeIn delay={0.12} distance={28}>
          <h1
            className="font-serif font-black leading-[0.88] tracking-tight text-foreground"
            style={{ fontSize: "clamp(4.5rem, 13vw, 10rem)" }}
          >
            Anugraha
            <br />
            <em className="not-italic font-medium text-accent">Awasthi</em>
          </h1>
        </FadeIn>

        <FadeIn delay={0.25} distance={20} className="mt-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
          <div className="max-w-sm">
            <div className="w-8 h-px bg-border mb-5" />
            <p className="text-base text-muted leading-relaxed">
              Building systems at scale. Chasing light through a lens.
              <br className="hidden sm:block" />
              Engineering at the intersection of code and craft.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/work"
              className="group flex items-center gap-2 text-sm font-medium border border-foreground/20 hover:border-foreground px-5 py-2.5 rounded-full transition-all duration-200 hover:bg-foreground hover:text-background"
            >
              View Work
              <ArrowRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/about"
              className="text-sm text-muted hover:text-foreground transition-colors duration-200"
            >
              About me
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* ─── Divider ──────────────────────────────────────────── */}
      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* ─── Featured Work ────────────────────────────────────── */}
      <section className="container-pad py-28">
        <FadeIn distance={16}>
          <div className="flex items-baseline justify-between mb-14">
            <h2 className="font-serif font-bold text-3xl">Selected Work</h2>
            <Link
              href="/work"
              className="text-sm text-muted hover:text-foreground transition-colors duration-200 flex items-center gap-1.5 group"
            >
              All projects
              <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </FadeIn>

        {/* Asymmetric grid: large left + 2 stacked right */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
          {featured[0] && (
            <FadeIn className="md:col-span-3" distance={20} delay={0.05}>
              <ProjectCard project={featured[0]} variant="large" index={0} />
            </FadeIn>
          )}
          <div className="md:col-span-2 flex flex-col gap-6">
            {featured.slice(1, 3).map((project, i) => (
              <FadeIn key={project.slug} distance={20} delay={0.1 + i * 0.08}>
                <ProjectCard project={project} variant="small" index={i + 1} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Divider ──────────────────────────────────────────── */}
      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* ─── Photography Teaser ───────────────────────────────── */}
      <section className="container-pad py-28">
        <FadeIn distance={16}>
          <div className="flex items-baseline justify-between mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted mb-2">Photography</p>
              <h2 className="font-serif font-bold text-3xl">Through the Lens</h2>
            </div>
            <a
              href="https://anugraha.art"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted hover:text-foreground transition-colors duration-200 flex items-center gap-1.5"
            >
              anugraha.art ↗
            </a>
          </div>
        </FadeIn>

        {/* Staggered offset photo strip */}
        <FadeInStagger className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featuredPhotos.map((photo, i) => {
            const mt = ["sm:mt-0", "sm:mt-12", "sm:mt-24"];
            return (
              <FadeInItem key={photo.slug} className={mt[i] ?? ""}>
                <Link href={`/photo/${photo.slug}`} className="group block">
                  <div className="relative overflow-hidden bg-surface rounded-sm aspect-[3/4]">
                    <Image
                      src={photo.coverImage}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-white font-serif font-bold text-lg leading-tight">
                        {photo.title}
                      </p>
                      <p className="text-white/55 text-xs mt-1">{photo.location} · {photo.year}</p>
                    </div>
                  </div>
                </Link>
              </FadeInItem>
            );
          })}
        </FadeInStagger>

        <FadeIn distance={12} className="mt-12 flex justify-center">
          <Link
            href="/photo"
            className="group flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors duration-200"
          >
            View all photo projects
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </FadeIn>
      </section>

      {/* ─── About strip ──────────────────────────────────────── */}
      <section className="container-pad pb-24">
        <FadeIn distance={20}>
          <div className="bg-surface rounded-sm p-10 md:p-16 flex flex-col md:flex-row md:items-center gap-8 justify-between">
            <div className="max-w-lg">
              <p className="text-xs uppercase tracking-[0.25em] text-muted mb-4">About</p>
              <h2 className="font-serif font-bold text-2xl md:text-3xl leading-tight">
                I build tools that feel like they were{" "}
                <em className="text-accent">made to be used.</em>
              </h2>
              <p className="text-sm text-muted mt-5 leading-relaxed">
                Software Engineer with a background in systems, frontend, and design. When I&apos;m not shipping code, I&apos;m out with a camera — I believe the same care that goes into a well-crafted interface goes into a well-composed frame.
              </p>
            </div>
            <Link
              href="/about"
              className="group shrink-0 self-start flex items-center gap-2 text-sm font-medium border border-foreground/20 hover:border-foreground px-5 py-2.5 rounded-full transition-all duration-200 hover:bg-foreground hover:text-background"
            >
              Read more
              <ArrowRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}
