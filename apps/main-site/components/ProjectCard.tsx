import Link from "next/link";
import type { Project } from "@/data/projects";
import { Rich, plain } from "@/components/Rich";

/** Text-first project card: meta row (status, context), title, summary, stack. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block h-full border-t border-border pt-[18px] transition-colors duration-200 hover:border-accent/60"
      aria-label={`${plain(project.title)}: read more`}
    >
      <div className="label flex flex-wrap gap-x-3 gap-y-1 normal-case tracking-[0.04em]">
        <i>{project.status}</i>
        <span><Rich text={project.context} /></span>
      </div>

      <h3 className="mt-2.5 mb-2 text-[26px] font-bold leading-[1.1] transition-[color,text-shadow] duration-200 group-hover:text-accent group-hover:[text-shadow:0_0_14px_rgba(61,245,122,.35)]">
        {project.title}
      </h3>

      <p className="m-0 text-muted">
        <Rich text={project.summary} />
      </p>

      <p className="label mt-3 normal-case tracking-[0.04em]">
        {project.stack.join(" · ")}
        <span className="ml-2 inline-block text-accent transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
          →
        </span>
      </p>
    </Link>
  );
}
