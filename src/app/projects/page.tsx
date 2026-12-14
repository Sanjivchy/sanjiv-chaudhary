import type { Metadata } from "next";
import { TextAnimate } from "@/components/ui/text-animate";
import { BlurFade } from "@/components/ui/blur-fade";
import { ProjectsExplorer } from "@/components/site/projects-explorer";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects by Sanjiv Chaudhary: ConvoRally, AI products AutoFin and SocialFlow AI, Nepal's census portal, IATI tools and more.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-36 sm:px-8 sm:pt-44">
      <header className="mb-14 max-w-3xl">
        <BlurFade>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Work · 2021 — now</p>
        </BlurFade>
        <h1 className="mt-4 text-balance text-5xl font-medium tracking-[-0.03em] sm:text-7xl">
          <TextAnimate as="span" delay={0.1}>
            Things I&apos;ve built
          </TextAnimate>
        </h1>
        <BlurFade delay={0.4}>
          <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
            AI products, real-time SaaS, and apps for NGOs, governments and drivers. Pick one to see the problem, what I
            built and the stack behind it.
          </p>
        </BlurFade>
      </header>
      <BlurFade delay={0.5}>
        <ProjectsExplorer />
      </BlurFade>
    </div>
  );
}
