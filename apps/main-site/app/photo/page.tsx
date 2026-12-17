import type { Metadata } from "next";
import { photos } from "@/data/photos";
import { PhotoCard } from "@/components/PhotoCard";
import { PageWrapper } from "@/components/PageWrapper";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { PERSON, SITE, PHOTO_PAGE } from "@/config/site";

export const metadata: Metadata = {
  title: "Photo",
  description: `Photography projects by ${PERSON.name}.`,
};

export default function PhotoPage() {
  return (
    <PageWrapper>
      {/* Page header */}
      <section className="container-pad pt-16 pb-12">
        <FadeIn delay={0.05} from="none">
          <p className="label">Photography</p>
        </FadeIn>
        <FadeIn delay={0.12} distance={24}>
          <h1 className="mt-4 leading-[0.95]" style={{ fontSize: "clamp(44px, 8vw, 96px)" }}>
            Through <span className="acc">the lens</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.2} distance={14}>
          <p className="mt-6 max-w-md text-muted">{PHOTO_PAGE.blurb}</p>
          <p className="mt-5">
            <a
              href={SITE.artSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-acc"
            >
              {SITE.artSiteUrl.replace("https://", "")} ↗
            </a>
          </p>
        </FadeIn>
      </section>

      {/* Photo grid: alternating portrait / landscape for rhythm */}
      <section className="container-pad pb-12">
        <FadeInStagger className="grid grid-cols-1 gap-x-8 gap-y-14 border-t border-border pt-10 sm:grid-cols-2">
          {photos.map((photo, i) => (
            <FadeInItem key={photo.slug}>
              <PhotoCard
                photo={photo}
                aspectRatio={i % 3 === 1 ? "landscape" : "portrait"}
              />
            </FadeInItem>
          ))}
        </FadeInStagger>
      </section>
    </PageWrapper>
  );
}
