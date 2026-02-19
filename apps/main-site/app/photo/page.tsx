import type { Metadata } from "next";
import { photos } from "@/data/photos";
import { PhotoCard } from "@/components/PhotoCard";
import { PageWrapper } from "@/components/PageWrapper";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Photo",
  description:
    "Photography projects by Anugraha Awasthi — landscapes, portraits, and documentary work.",
};

export default function PhotoPage() {
  return (
    <PageWrapper>
      {/* Page header */}
      <section className="container-pad pt-20 pb-16">
        <FadeIn delay={0.05} from="none">
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-4 font-medium">
            Photography
          </p>
        </FadeIn>
        <FadeIn delay={0.12} distance={28}>
          <h1
            className="font-serif font-black leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 10vw, 7rem)" }}
          >
            Through
            <br />
            <em className="not-italic font-medium text-accent">the Lens</em>
          </h1>
        </FadeIn>
        <FadeIn delay={0.22} distance={16}>
          <p className="mt-6 text-base text-muted max-w-md leading-relaxed">
            Visual stories from landscapes, streets, and quiet moments. Shot on the Nikon Z6&nbsp;II.
          </p>
          <p className="mt-3 text-sm">
            <a
              href="https://anugraha.art"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors duration-200 underline underline-offset-4"
            >
              Also see anugraha.art ↗
            </a>
          </p>
        </FadeIn>
      </section>

      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* Photo grid — alternating portrait / landscape for visual rhythm */}
      <section className="container-pad py-24">
        <FadeInStagger className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16">
          {photos.map((photo, i) => (
            <FadeInItem key={photo.slug}>
              <PhotoCard
                photo={photo}
                index={i}
                aspectRatio={i % 3 === 1 ? "landscape" : "portrait"}
              />
            </FadeInItem>
          ))}
        </FadeInStagger>
      </section>
    </PageWrapper>
  );
}
