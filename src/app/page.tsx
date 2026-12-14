import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { TextAnimate } from "@/components/ui/text-animate";
import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import { BorderBeam } from "@/components/ui/border-beam";
import { ExperienceTimeline } from "@/components/ui/experience-timeline";
import { ProjectCard } from "@/components/site/project-card";
import { SectionHeading } from "@/components/site/section-heading";
import { StackMarquee } from "@/components/site/stack-marquee";
import { SocialLinks } from "@/components/site/social-links";
import { CopyEmail } from "@/components/site/copy-email";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { site, yearsOfExperience } from "@/data/site";

const featured = projects.filter((p) => p.featured);

const stats = [
  { value: yearsOfExperience, suffix: "+", label: "years shipping production frontends" },
  { value: projects.length, suffix: "", label: "products shipped for real users" },
  { value: 6, suffix: "", label: "LLM providers behind one AI layer" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <Spotlight />
        <div
          aria-hidden="true"
          className="mask-radial absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage: "radial-gradient(hsl(var(--foreground) / 0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-20 pt-36 sm:px-8">
          <BlurFade delay={0.1}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 py-1.5 pl-2 pr-4 text-sm backdrop-blur transition-colors hover:border-foreground/20"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span
                className="animate-shiny-text bg-clip-text bg-no-repeat text-muted-foreground [--shiny-width:90px] [background-image:linear-gradient(to_right,transparent,hsl(var(--foreground)),transparent)] [background-position:0_0] [background-size:var(--shiny-width)_100%]"
              >
                Available for new opportunities
              </span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          </BlurFade>

          <h1 className="mt-8 max-w-5xl text-balance text-[2.6rem] font-medium leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[5.5rem]">
            <TextAnimate as="span" delay={0.2} className="block">
              I build interfaces for
            </TextAnimate>
            <TextAnimate as="span" delay={0.45} className="block" segmentClassName="font-serif font-normal italic text-primary">
              AI agents
            </TextAnimate>
            <TextAnimate as="span" delay={0.6} className="block">
              and real-time SaaS.
            </TextAnimate>
          </h1>

          <BlurFade delay={0.9}>
            <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              I&apos;m Sanjiv, a Senior Frontend Engineer in Kathmandu with {yearsOfExperience}+ years in React, Next.js, Vue and
              TypeScript. I lead the ConvoRally frontend at Searchable Design and build LLM features with grounded answers,
              agent workflows and human handoff.
            </p>
          </BlurFade>

          <BlurFade delay={1.05} className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]"
            >
              View selected work
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition-colors duration-200 hover:bg-accent"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Resume
            </a>
            <SocialLinks className="ml-1" />
          </BlurFade>

          <dl className="mt-20 grid max-w-3xl grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-3">
            {stats.map((s, i) => (
              <BlurFade key={s.label} delay={1.2 + i * 0.08}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <p className="text-4xl font-medium tracking-tight">
                    <NumberTicker value={s.value} delay={1.3 + i * 0.1} />
                    <span className="text-primary">{s.suffix}</span>
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
                </dd>
              </BlurFade>
            ))}
          </dl>
        </div>
      </section>

      {/* Stack */}
      <section aria-label="Stack" className="py-8">
        <StackMarquee />
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-6xl px-5 pt-28 sm:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Products I&apos;ve helped <span className="font-serif font-normal italic">ship</span>
            </>
          }
          description="Real-time construction software, AI agents that hand off to humans, and national data portals."
          action={
            <Link href="/projects" className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
              All {projects.length} projects
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          }
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {featured.map((project, i) => (
            <BlurFade
              key={project.slug}
              inView
              delay={i * 0.08}
              className={i === 0 ? "h-full lg:col-span-2 lg:row-span-2" : "h-full"}
            >
              <ProjectCard project={project} large={i === 0} />
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-32 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Experience"
            title={
              <>
                {yearsOfExperience}+ years of <span className="font-serif font-normal italic">shipping</span>
              </>
            }
            description="From intern to senior engineer: I design frontend architecture, lead code reviews and mentor engineers, and I still write most of the code myself."
            className="mb-6"
          />
          <BlurFade inView>
            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              More about me
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </BlurFade>
        </div>
        <ExperienceTimeline items={experiences} compact />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pt-32 sm:px-8">
        <BlurFade inView>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-16 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-0"
              style={{ background: "radial-gradient(60% 80% at 50% 0%, hsl(var(--primary) / 0.12), transparent 70%)" }}
            />
            <BorderBeam size={160} duration={10} />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Next step</p>
              <h2 className="mx-auto mt-4 max-w-2xl text-balance text-4xl font-medium tracking-tight sm:text-5xl">
                Have a product that needs a <span className="font-serif font-normal italic">sharp frontend</span>?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
                I&apos;m open to full-time roles and selected freelance work. The fastest way to reach me is email.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <CopyEmail />
                <Link
                  href="/contact"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]"
                >
                  Start a conversation
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </BlurFade>
      </section>
    </>
  );
}
