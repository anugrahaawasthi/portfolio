import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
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
      <div className="container-pad pt-12">
        <Link href="/photo" className="link label normal-case tracking-[0.04em]">
          ← all photos
        </Link>
      </div>

      {/* Header */}
      <section className="container-pad pt-8 pb-10">
        {photo.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {photo.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-2.5 py-0.5 text-[12px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h1 className="leading-[1.02]" style={{ fontSize: "clamp(36px, 6vw, 72px)" }}>
          {photo.title}
        </h1>
        {(photo.location || photo.year) && (
          <p className="label mt-4 normal-case tracking-[0.04em]">
            {[photo.location, photo.year].filter(Boolean).join(" · ")}
          </p>
        )}
      </section>

      {/* Cover image */}
      <div className="container-pad pb-8">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-border bg-surface">
          <Image
            src={photo.coverImage}
            alt={photo.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1100px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Description */}
      {photo.description && (
        <section className="container-pad pb-14">
          <p className="max-w-2xl text-muted">{photo.description}</p>
        </section>
      )}

      {/* Gallery */}
      {photo.images.length > 1 && (
        <section className="container-pad pb-20">
          <p className="label mb-6">Series</p>
          <div className="columns-1 gap-4 space-y-4 sm:columns-2">
            {photo.images.slice(1).map((img, i) => (
              <div
                key={img}
                className="relative break-inside-avoid overflow-hidden rounded-sm border border-border bg-surface"
              >
                <Image
                  src={img}
                  alt={`${photo.title}, ${i + 2}`}
                  width={800}
                  height={600}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* More photos */}
      {others.length > 0 && (
        <section className="container-pad pb-12">
          <h2 className="border-t border-border pt-6 text-[28px]">More series</h2>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {others.map((p) => (
              <Link key={p.slug} href={`/photo/${p.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-border bg-surface transition-colors duration-300 group-hover:border-accent/50">
                  <Image
                    src={p.coverImage}
                    alt={p.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="photo-dim object-cover group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-lg font-bold">{p.title}</p>
                    {p.location && <p className="label mt-0.5 normal-case tracking-[0.04em]">{p.location}</p>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageWrapper>
  );
}
