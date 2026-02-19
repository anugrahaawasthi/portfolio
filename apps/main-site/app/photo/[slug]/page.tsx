import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { photos } from "@/data/photos";
import { PageWrapper } from "@/components/PageWrapper";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return photos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const photo = photos.find((p) => p.slug === slug);
  if (!photo) return {};
  return {
    title: photo.title,
    description: photo.description,
  };
}

export default async function PhotoDetailPage({ params }: Props) {
  const { slug } = await params;
  const photo = photos.find((p) => p.slug === slug);

  if (!photo) notFound();

  const others = photos.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <PageWrapper>
      {/* Back */}
      <div className="container-pad pt-14">
        <Link
          href="/photo"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors duration-200 group"
        >
          <ArrowLeft size={14} className="transition-transform duration-200 group-hover:-translate-x-1" />
          All photos
        </Link>
      </div>

      {/* Header */}
      <section className="container-pad pt-10 pb-16">
        <div className="mb-3 flex flex-wrap gap-2">
          {photo.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase tracking-wider text-muted border border-border px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="font-serif font-black text-5xl md:text-7xl leading-[0.9] tracking-tight">
          {photo.title}
        </h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted">
          <span>{photo.location}</span>
          <span>·</span>
          <span>{photo.year}</span>
        </div>
      </section>

      {/* Cover image — hero */}
      <div className="container-pad pb-8">
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface rounded-sm">
          <Image
            src={photo.coverImage}
            alt={photo.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1120px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Description */}
      <section className="container-pad pb-16">
        <div className="max-w-2xl">
          <p className="text-base text-muted leading-relaxed">{photo.description}</p>
        </div>
      </section>

      {/* Gallery */}
      {photo.images.length > 1 && (
        <section className="container-pad pb-24">
          <p className="text-[10px] uppercase tracking-wider text-muted mb-8">Series</p>
          <div className="columns-1 sm:columns-2 gap-4 space-y-4">
            {photo.images.slice(1).map((img, i) => (
              <div
                key={i}
                className="relative overflow-hidden bg-surface rounded-sm break-inside-avoid"
              >
                <Image
                  src={img}
                  alt={`${photo.title} — ${i + 2}`}
                  width={800}
                  height={600}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* More photos */}
      {others.length > 0 && (
        <>
          <div className="container-pad">
            <hr className="divider" />
          </div>
          <section className="container-pad py-20">
            <h2 className="font-serif font-bold text-2xl mb-10">More Series</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {others.map((p) => (
                <Link key={p.slug} href={`/photo/${p.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-surface rounded-sm">
                    <Image
                      src={p.coverImage}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-white font-serif font-bold text-lg">{p.title}</p>
                      <p className="text-white/60 text-xs mt-0.5">{p.location}</p>
                    </div>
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

