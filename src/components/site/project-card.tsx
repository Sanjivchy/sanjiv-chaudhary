import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { ProjectCover } from "@/components/site/project-cover";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  large = false,
  priority = false,
}: {
  project: Project;
  large?: boolean;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full cursor-pointer rounded-3xl focus-visible:ring-offset-4"
      aria-label={`${project.title}: ${project.tagline}`}
    >
      <MagicCard glow={`${project.hue} 80% 65%`} className="h-full rounded-3xl">
       <div className="flex h-full flex-col">
        <div className={cn("p-2", large && "lg:flex lg:flex-1 lg:flex-col")}>
          <ProjectCover
            project={project}
            priority={priority}
            sizes={large ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
            className={cn("rounded-2xl", large && "lg:aspect-auto lg:min-h-[420px] lg:flex-1")}
          />
        </div>
        <div className={cn("flex flex-col gap-3 px-5 pb-5 pt-3", !large && "flex-1")}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {project.company} · {project.platforms.join(" / ")}
              </p>
              <h3 className={cn("mt-2 flex flex-wrap items-center gap-2 font-medium tracking-tight", large ? "text-2xl" : "text-xl")}>
                {project.title}
                {project.status && (
                  <span className="rounded-full border border-primary/40 px-2 py-0.5 font-mono text-[10px] font-normal uppercase tracking-wider text-primary">
                    {project.status}
                  </span>
                )}
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:rotate-45" />
            </span>
          </div>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Stack">
            {project.stack.slice(0, large ? 6 : 4).map((s) => (
              <li key={s} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
                {s}
              </li>
            ))}
          </ul>
        </div>
       </div>
      </MagicCard>
    </Link>
  );
}
