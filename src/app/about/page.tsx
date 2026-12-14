import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, GraduationCap, Languages, MapPin } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { ExperienceTimeline } from "@/components/ui/experience-timeline";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/site/section-heading";
import { experiences, skillGroups } from "@/data/experience";
import { site, yearsOfExperience } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, skills and background of Sanjiv Chaudhary, frontend engineer in Kathmandu.",
};

const principles = [
  {
    title: "Architecture before pixels",
    body: "Domain-based structure, a real design system and API contracts agreed up front, so the code has a shape the whole team can follow.",
  },
  {
    title: "AI that knows its limits",
    body: "Answers grounded in real data with sources, structured output validated by schema, and a person in the loop whenever confidence is low.",
  },
  {
    title: "Safety nets on every merge",
    body: "TypeScript, Vitest, Playwright and CI that blocks failing builds, plus AI code review, so speed never costs quality.",
  },
];

const facts = [
  { Icon: MapPin, label: "Based in", value: site.location },
  { Icon: GraduationCap, label: "Education", value: "BIT, KIST College of IT (2017 — 2022)" },
  { Icon: Languages, label: "Languages", value: "English, Nepali" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-36 sm:px-8 sm:pt-44">
      <header className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <BlurFade>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">About</p>
          </BlurFade>
          <h1 className="mt-4 text-balance text-5xl font-medium leading-[1.02] tracking-[-0.03em] sm:text-7xl">
            <TextAnimate as="span" delay={0.1} className="block">
              Senior frontend engineer,
            </TextAnimate>
            <TextAnimate as="span" delay={0.3} className="block" segmentClassName="font-serif font-normal italic text-primary">
              building with AI.
            </TextAnimate>
          </h1>
        </div>
        <BlurFade delay={0.5} className="space-y-5 text-pretty text-lg leading-relaxed text-muted-foreground">
          <p>
            I&apos;ve spent {yearsOfExperience}+ years building web and mobile apps with React, Next.js, Vue and TypeScript:
            aid transparency tools, Nepal&apos;s census portal, a nationwide EV charger map and real-time SaaS.
          </p>
          <p>
            Today I&apos;m a Senior Software Engineer at Searchable Design, leading the ConvoRally frontend. On my own I build
            AI products with grounded answers, agent workflows and human handoff, like AutoFin and SocialFlow AI.
          </p>
        </BlurFade>
      </header>

      <BlurFade delay={0.6}>
        <dl className="mt-16 grid gap-6 border-y border-border py-8 sm:grid-cols-3">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent">
                <Icon aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
              </span>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </BlurFade>

      <section className="mt-28">
        <SectionHeading eyebrow="How I work" title="Three things I don't compromise on" />
        <ul className="grid gap-4 md:grid-cols-3">
          {principles.map((p, i) => (
            <BlurFade as="li" key={p.title} inView delay={i * 0.08} className="h-full">
              <MagicCard className="h-full rounded-3xl">
                <div className="p-7">
                  <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-8 text-xl font-medium tracking-tight">{p.title}</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </MagicCard>
            </BlurFade>
          ))}
        </ul>
      </section>

      <section className="mt-32 grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Experience" title="Where I've worked" className="mb-6" />
          <BlurFade inView>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition-colors duration-200 hover:bg-accent"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Download resume
            </a>
          </BlurFade>
        </div>
        <ExperienceTimeline items={experiences} />
      </section>

      <section className="mt-32">
        <SectionHeading eyebrow="Toolkit" title="Skills & tools" description="What I reach for day to day, grouped by job." />
        <div className="divide-y divide-border border-y border-border">
          {skillGroups.map((group, i) => (
            <BlurFade key={group.title} inView delay={i * 0.05} className="grid gap-4 py-6 md:grid-cols-[1fr_2.2fr]">
              <h3 className="text-muted-foreground">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border px-3.5 py-1.5 text-sm transition-colors duration-200 hover:border-primary/60 hover:text-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </BlurFade>
          ))}
        </div>
      </section>

      <BlurFade inView className="mt-28 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-card p-8 sm:flex-row sm:items-center sm:p-10">
        <p className="max-w-lg text-balance text-2xl font-medium tracking-tight">
          Curious what this looks like in practice? <span className="text-muted-foreground">See the work.</span>
        </p>
        <Link
          href="/projects"
          className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]"
        >
          View projects
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </BlurFade>
    </div>
  );
}
