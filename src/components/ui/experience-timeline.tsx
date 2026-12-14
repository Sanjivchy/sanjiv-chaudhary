// Adapted from 21st.dev "Experience Timeline" (shadcnui-blocks/timeline-01):
// data comes in as props, entries fade in on scroll, and the current role gets a live marker.
import { ArrowUpRight, Building2, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlurFade } from "@/components/ui/blur-fade";
import type { Experience } from "@/data/experience";

export function ExperienceTimeline({ items, compact = false }: { items: Experience[]; compact?: boolean }) {
  return (
    <ol className="relative ml-3">
      <div aria-hidden="true" className="absolute bottom-0 left-0 top-4 border-l border-border" />
      {items.map((exp, index) => {
        const current = exp.period.includes("Present");
        return (
          <li key={`${exp.company}-${exp.role}`} className="relative pb-12 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute left-px top-3 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border-2 border-primary bg-background ring-8 ring-background"
            >
              {current && <span className="absolute h-3 w-3 animate-ping rounded-full bg-primary/40 motion-reduce:hidden" />}
            </span>

            <BlurFade inView delay={index * 0.08} className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent">
                  <Building2 aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                </span>
                {exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-base font-medium transition-colors hover:text-primary"
                  >
                    {exp.company}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ) : (
                  <span className="text-base font-medium">{exp.company}</span>
                )}
                {exp.type && (
                  <Badge variant="outline" className="font-mono text-[10px] uppercase tracking-wider">
                    {exp.type}
                  </Badge>
                )}
              </div>

              <div>
                <h3 className="text-xl font-medium tracking-tight">{exp.role}</h3>
                <p className="mt-1.5 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                  {exp.period}
                </p>
              </div>

              <p className="max-w-prose text-pretty text-muted-foreground">{exp.summary}</p>

              {!compact && (
                <ul className="max-w-prose space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </BlurFade>
          </li>
        );
      })}
    </ol>
  );
}
