import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { PageWrapper } from "@/components/PageWrapper";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { PERSON, WORK_PAGE } from "@/config/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Engineering projects by ${PERSON.name} — design systems, web apps, and tools.`,
};

export default function WorkPage() {
  return (
    <PageWrapper>
      {/* Page header */}
      <section className="container-pad pt-20 pb-16">
        <FadeIn delay={0.05} from="none">
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-4 font-medium">
            {WORK_PAGE.eyebrow}
          </p>
        </FadeIn>
        <FadeIn delay={0.12} distance={28}>
          <h1
            className="font-serif font-black leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 10vw, 7rem)" }}
          >
            {WORK_PAGE.headingMain}
            <br />
            <em className="not-italic font-medium text-accent">{WORK_PAGE.headingAccent}</em>
          </h1>
        </FadeIn>
        <FadeIn delay={0.22} distance={16}>
          <p className="mt-6 text-base text-muted max-w-md leading-relaxed">
            {WORK_PAGE.subheading}
          </p>
        </FadeIn>
      </section>

      <div className="container-pad">
        <hr className="divider" />
      </div>

      {/* Projects grid */}
      <section className="container-pad py-24">
        <FadeInStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {projects.map((project) => (
            <FadeInItem key={project.slug}>
              <ProjectCard project={project} />
            </FadeInItem>
          ))}
        </FadeInStagger>
      </section>
    </PageWrapper>
  );
}
