import Link from "next/link";
import Image from "next/image";
import { featuredProjects } from "@/data/projects";
import { photos } from "@/data/photos";
import { ProjectCard } from "@/components/ProjectCard";
import { PageWrapper } from "@/components/PageWrapper";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { HERO, SELECTED_WORK, PHOTO_TEASER, ABOUT_STRIP, SITE } from "@/config/site";

export default function HomePage() {
  const featuredPhotos = photos.filter((p) => p.featured).slice(0, 3);

  return (
    <PageWrapper>
      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="container-pad flex min-h-[62vh] flex-col justify-center py-12">
        <FadeIn delay={0.05} from="none">
          <p className="label">
            <b>{HERO.role}</b>
            {HERO.tagRest.map((part) => (
              <span key={part}> · {part}</span>
            ))}
          </p>
        </FadeIn>

        <FadeIn delay={0.12} distance={24}>
          <h1
            className="font-name mt-[18px] mb-0 leading-[0.95]"
            style={{ fontSize: "clamp(44px, 8.5vw, 112px)" }}
          >
            {HERO.firstName}
            <span className="acc block">{HERO.lastName}</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.22} distance={16}>
          <p className="mt-7 max-w-[560px] text-[15px] leading-relaxed">{HERO.lede}</p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link href="/work" className="btn btn-acc">
              view work <span aria-hidden>→</span>
            </Link>
            <Link href="/about" className="btn">
              about me
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* ─── Selected work ───────────────────────────────────── */}
      <section className="container-pad pt-6 pb-24">
        <FadeIn distance={12}>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-[28px]">{SELECTED_WORK.heading}</h2>
            <Link href="/work" className="link label normal-case tracking-[0.04em]">
              all projects →
            </Link>
          </div>
        </FadeIn>

        <FadeInStagger className="card-grid mt-6">
          {featuredProjects.map((project) => (
            <FadeInItem key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </FadeInItem>
          ))}
        </FadeInStagger>
      </section>

      {/* ─── Photography teaser ──────────────────────────────── */}
      {featuredPhotos.length > 0 && (
        <section className="container-pad pb-24">
          <FadeIn distance={12}>
            <div className="flex items-baseline justify-between gap-4 border-t border-border pt-6">
              <div>
                <p className="label">{PHOTO_TEASER.eyebrow}</p>
                <h2 className="mt-1 text-[28px]">{PHOTO_TEASER.heading}</h2>
              </div>
              <a
                href={SITE.artSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link label normal-case tracking-[0.04em]"
              >
                {SITE.artSiteUrl.replace("https://", "")} ↗
              </a>
            </div>
          </FadeIn>

          <FadeInStagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {featuredPhotos.map((photo, i) => {
              const mt = ["sm:mt-0", "sm:mt-12", "sm:mt-24"];
              return (
                <FadeInItem key={photo.slug} className={mt[i] ?? ""}>
                  <Link href={`/photo/${photo.slug}`} className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-border bg-surface transition-colors duration-300 group-hover:border-accent/50">
                      <Image
                        src={photo.coverImage}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="photo-dim object-cover group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <p className="text-lg font-bold leading-tight">{photo.title}</p>
                        {(photo.location || photo.year) && (
                          <p className="label mt-1 normal-case tracking-[0.04em]">
                            {[photo.location, photo.year].filter(Boolean).join(" · ")}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </FadeInItem>
              );
            })}
          </FadeInStagger>

          <FadeIn distance={10} className="mt-12 flex justify-center">
            <Link href="/photo" className="link label normal-case tracking-[0.04em]">
              all photo series →
            </Link>
          </FadeIn>
        </section>
      )}

      {/* ─── About strip ─────────────────────────────────────── */}
      <section className="container-pad pb-8">
        <FadeIn distance={16}>
          <div className="flex flex-col justify-between gap-8 rounded-sm border border-border bg-surface/70 p-8 backdrop-blur-[2px] md:flex-row md:items-center md:p-12">
            <div className="max-w-xl">
              <p className="label">About</p>
              <h2 className="mt-3 text-2xl leading-tight md:text-3xl">
                {ABOUT_STRIP.headingPlain} <span className="acc">{ABOUT_STRIP.headingAccented}</span>
              </h2>
              <p className="mt-5 text-muted">{ABOUT_STRIP.body}</p>
            </div>
            <Link href="/about" className="btn shrink-0 self-start md:self-center">
              read more <span aria-hidden>→</span>
            </Link>
          </div>
        </FadeIn>
      </section>
    </PageWrapper>
  );
}
