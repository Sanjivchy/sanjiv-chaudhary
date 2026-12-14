import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { Badge } from "@/components/ui/badge";
import { MagicCard } from "@/components/ui/magic-card";
import { ProjectCover } from "@/components/site/project-cover";
import { getAdjacentProject, getProject, projects } from "@/data/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: project.cover ? { images: [project.cover] } : undefined,
  };
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = getAdjacentProject(project.slug);
  const index = projects.findIndex((p) => p.slug === project.slug) + 1;
  const glow = `hsl(${project.hue} 80% 60% / 0.18)`;

  const meta = [
    { label: "Role", value: project.role },
    { label: "Company", value: project.company },
    { label: "Client", value: project.client },
    { label: "Platform", value: project.platforms.join(", ") },
  ];

  return (
    <article className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]"
        style={{ background: `radial-gradient(60% 50% at 50% 0%, ${glow}, transparent 70%)` }}
      />

      <div className="mx-auto max-w-6xl px-5 pt-32 sm:px-8 sm:pt-40">
        <BlurFade>
          <Link
            href="/projects"
            className="group inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            All work
          </Link>
        </BlurFade>

        <header className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <BlurFade delay={0.05}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Case study {String(index).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                {project.status && <span className="ml-3 rounded-full border border-primary/40 px-2 py-0.5">{project.status}</span>}
              </p>
            </BlurFade>
            <h1 className="mt-4 text-balance text-5xl font-medium tracking-[-0.03em] sm:text-7xl">
              <TextAnimate as="span" delay={0.1}>
                {project.title}
              </TextAnimate>
            </h1>
            <BlurFade delay={0.35}>
              <p className="mt-6 max-w-xl text-pretty text-xl leading-relaxed text-muted-foreground">{project.tagline}</p>
            </BlurFade>
          </div>

          <BlurFade delay={0.45} className="flex flex-wrap gap-3 lg:justify-end">
            {project.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  i === 0
                    ? "group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]"
                    : "group inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition-colors duration-200 hover:bg-accent"
                }
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </BlurFade>
        </header>

        <BlurFade delay={0.5}>
          <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-border py-6 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{m.label}</dt>
                <dd className="mt-1.5 text-sm sm:text-base">{m.value}</dd>
              </div>
            ))}
          </dl>
        </BlurFade>

        {/* Hero visual in a browser frame */}
        <BlurFade delay={0.6} offset={24}>
          <figure className="mt-14 overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-black/50">
            <div aria-hidden="true" className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-foreground/15" />
              <span className="h-3 w-3 rounded-full bg-foreground/15" />
              <span className="h-3 w-3 rounded-full bg-foreground/15" />
              {project.links[0] && (
                <span className="mx-auto truncate rounded-full bg-secondary px-4 py-1 font-mono text-xs text-muted-foreground">
                  {new URL(project.links[0].href).hostname.replace(/^www\./, "")}
                </span>
              )}
            </div>
            <ProjectCover project={project} priority sizes="(min-width: 1152px) 1152px, 100vw" />
          </figure>
        </BlurFade>

        {/* Overview + stack */}
        <div className="mt-24 grid gap-14 lg:grid-cols-[1fr_2fr]">
          <BlurFade inView>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Overview</h2>
            <div className="mt-6">
              <h3 className="mb-3 text-sm text-muted-foreground">Stack</h3>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s}>
                    <Badge variant="secondary" className="px-3 py-1 text-sm font-normal">
                      {s}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
          <div className="space-y-6">
            {project.overview.map((para, i) => (
              <BlurFade key={i} inView delay={i * 0.08}>
                <p className={i === 0 ? "text-pretty text-2xl leading-snug tracking-tight sm:text-3xl" : "text-pretty text-lg leading-relaxed text-muted-foreground"}>
                  {para}
                </p>
              </BlurFade>
            ))}
          </div>
        </div>

        {/* Contributions */}
        <section className="mt-28">
          <BlurFade inView>
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">What I built</h2>
          </BlurFade>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {project.contributions.map((c, i) => (
              <BlurFade as="li" key={c.title} inView delay={i * 0.06} className="h-full">
                <MagicCard glow={`${project.hue} 80% 65%`} className="h-full rounded-3xl">
                  <div className="p-7">
                    <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-6 text-xl font-medium tracking-tight">{c.title}</h3>
                    <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{c.body}</p>
                  </div>
                </MagicCard>
              </BlurFade>
            ))}
          </ol>
        </section>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="mt-28">
            <BlurFade inView>
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">On mobile</h2>
            </BlurFade>
            <div className="mt-8 flex flex-wrap justify-center gap-8 rounded-3xl border border-border bg-card px-6 py-12">
              {project.gallery.map((g) => (
                <BlurFade key={g.src} inView>
                  <figure className="w-[260px] overflow-hidden rounded-[2.2rem] border-[6px] border-secondary bg-background shadow-2xl shadow-black/60">
                    <Image src={g.src} alt={g.alt} width={780} height={1688} className="h-auto w-full" sizes="260px" />
                  </figure>
                </BlurFade>
              ))}
            </div>
          </section>
        )}

        {/* Next project */}
        <BlurFade inView className="mt-32">
          <Link
            href={`/projects/${next.slug}`}
            className="group grid cursor-pointer items-center gap-8 rounded-3xl border border-border bg-card p-4 transition-colors duration-300 hover:border-foreground/20 md:grid-cols-[1fr_1.2fr] md:p-6"
          >
            <div className="px-2 md:px-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Next project</p>
              <p className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{next.title}</p>
              <p className="mt-2 text-muted-foreground">{next.tagline}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm text-primary">
                Read case study
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <ProjectCover project={next} className="rounded-2xl" sizes="(min-width: 768px) 50vw, 100vw" />
          </Link>
        </BlurFade>
      </div>
    </article>
  );
}
