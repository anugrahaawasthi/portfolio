import type { Metadata } from "next";
import { GROUPS, projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { PageWrapper } from "@/components/PageWrapper";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { PERSON, WORK_PAGE } from "@/config/site";

export const metadata: Metadata = {
  title: "Work",
  description: `Engineering work by ${PERSON.name}: production LLM systems, agent infrastructure, CarPlay on an Audi cluster, and research papers.`,
};

export default function WorkPage() {
  return (
    <PageWrapper>
      {/* Page header */}
      <section className="container-pad pt-16 pb-12">
        <FadeIn delay={0.05} from="none">
          <p className="label">{WORK_PAGE.eyebrow}</p>
        </FadeIn>
        <FadeIn delay={0.12} distance={24}>
          <h1
            className="mt-4 leading-[0.95]"
            style={{ fontSize: "clamp(44px, 8vw, 96px)" }}
          >
            {WORK_PAGE.headingMain}{" "}
            <span className="acc">{WORK_PAGE.headingAccent}</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.2} distance={14}>
          <p className="mt-6 max-w-xl text-muted">{WORK_PAGE.subheading}</p>
          <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Sections">
            {GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="link label normal-case tracking-[0.04em]">
                {g.label}
              </a>
            ))}
          </nav>
        </FadeIn>
      </section>

      {GROUPS.map((group) => {
        const items = projects.filter((p) => p.group === group.id);
        if (items.length === 0) return null;
        return (
          <section key={group.id} id={group.id} className="container-pad scroll-mt-24 pb-20">
            <FadeIn distance={12}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="text-[28px]">{group.label}</h2>
                <p className="label normal-case tracking-[0.04em]">{group.blurb}</p>
              </div>
            </FadeIn>
            <FadeInStagger className="card-grid mt-6">
              {items.map((project) => (
                <FadeInItem key={project.slug} className="h-full">
                  <ProjectCard project={project} />
                </FadeInItem>
              ))}
            </FadeInStagger>
          </section>
        );
      })}
    </PageWrapper>
  );
}
