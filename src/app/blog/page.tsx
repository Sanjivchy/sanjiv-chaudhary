import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";

export const metadata: Metadata = { title: "Writing" };

export default function BlogPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 pt-36 text-center">
      <BlurFade>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Writing</p>
        <h1 className="mt-4 text-5xl font-medium tracking-tight">
          Notes are <span className="font-serif font-normal italic">on the way</span>.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          I&apos;m writing up lessons from building maps, auth flows and design systems. Until then, the work speaks.
        </p>
        <Link
          href="/projects"
          className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition-colors hover:bg-accent"
        >
          See projects
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </BlurFade>
    </div>
  );
}
