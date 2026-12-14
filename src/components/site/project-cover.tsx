import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** A project's screenshot, or a generated cover when there isn't one. */
export function ProjectCover({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const glow = `hsl(${project.hue} 80% 60% / 0.35)`;

  if (project.cover) {
    return (
      <div className={cn("relative aspect-[16/10] overflow-hidden bg-muted", className)}>
        <Image
          src={project.cover}
          alt={`${project.title} screenshot`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
      </div>
    );
  }

  const initials = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      role="img"
      aria-label={`${project.title} cover`}
      className={cn("relative aspect-[16/10] overflow-hidden bg-card", className)}
      style={{ backgroundImage: `radial-gradient(80% 70% at 70% 20%, ${glow}, transparent 70%)` }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
        <span
          aria-hidden="true"
          className="font-serif text-7xl italic text-foreground/90 sm:text-8xl"
          style={{ textShadow: `0 0 60px ${glow}` }}
        >
          {initials}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {project.client}
        </span>
      </div>
    </div>
  );
}
