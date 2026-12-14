import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 pt-36 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">404</p>
      <h1 className="mt-4 text-5xl font-medium tracking-tight">
        This page <span className="font-serif font-normal italic">doesn&apos;t exist</span>.
      </h1>
      <Link
        href="/"
        className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 font-medium transition-colors hover:bg-accent"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        Back home
      </Link>
    </div>
  );
}
