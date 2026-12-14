import Link from "next/link";
import { navItems, site } from "@/data/site";
import { SocialLinks } from "@/components/site/social-links";
import { LocalTime } from "@/components/site/local-time";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-4">
          <p className="font-serif text-4xl italic tracking-tight sm:text-5xl">{site.name}</p>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {site.location} · <LocalTime />
          </p>
          <SocialLinks />
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-6 md:items-end">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-foreground">
                Resume
              </a>
            </li>
          </ul>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. Built with Next.js, Tailwind and Motion.
          </p>
        </nav>
      </div>
    </footer>
  );
}
