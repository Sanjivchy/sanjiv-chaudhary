"use client";

// Adapted from 21st.dev "Floating Glassmorphic Navbar with Morphing Pill Indicator" (themeocean),
// wired to Next.js routing: the active link follows the current route.
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type NavItem = { label: string; href: string };

type FloatingNavbarProps = {
  brandName: string;
  brandMark: string;
  navItems: NavItem[];
  cta: NavItem;
};

const SPRING = { type: "spring", stiffness: 420, damping: 34, mass: 0.8 } as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function NavLinks({
  items,
  pathname,
  hovered,
  layoutId,
  vertical = false,
  reduceMotion,
  onHover,
  onSelect,
}: {
  items: NavItem[];
  pathname: string;
  hovered: string | null;
  layoutId: string;
  vertical?: boolean;
  reduceMotion: boolean;
  onHover: (href: string | null) => void;
  onSelect: () => void;
}) {
  const activeHref = items.find((i) => isActive(pathname, i.href))?.href;
  const highlighted = hovered ?? activeHref;

  return (
    <ul role="list" className={cn("flex", vertical ? "flex-col gap-1" : "items-center gap-1")}>
      {items.map((item) => {
        const active = item.href === activeHref;
        const lit = item.href === highlighted;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onSelect}
              onPointerEnter={(e) => e.pointerType === "mouse" && onHover(item.href)}
              onPointerLeave={() => onHover(null)}
              onFocus={() => onHover(item.href)}
              onBlur={() => onHover(null)}
              className={cn(
                "relative isolate flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-200",
                vertical && "min-h-12",
                lit ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {lit && (
                <motion.span
                  layoutId={layoutId}
                  aria-hidden="true"
                  transition={reduceMotion ? { duration: 0 } : SPRING}
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                />
              )}
              {item.label}
              {active && <span aria-hidden="true" className="ml-2 h-1.5 w-1.5 rounded-full bg-primary" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function FloatingNavbar({ brandName, brandMark, navItems, cta }: FloatingNavbarProps) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const desktopId = useId();
  const mobileId = useId();
  const panelId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onResize = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    wide.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      wide.removeEventListener("change", onResize);
    };
  }, [open]);

  const ctaClasses =
    "group inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.97]";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
      <motion.div
        ref={rootRef}
        initial={reduceMotion ? false : { y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 26, delay: 0.1 }}
        className="pointer-events-auto relative w-full max-w-md md:w-auto md:max-w-none"
      >
        <nav
          aria-label="Main"
          className={cn(
            "relative flex items-center justify-between gap-2 rounded-full border border-border px-2 py-2 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow] duration-300 md:gap-4",
            scrolled ? "bg-background/90 shadow-xl shadow-black/40" : "bg-background/70 shadow-lg shadow-black/20",
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent"
          />

          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-[11px] font-semibold text-background">
              {brandMark}
            </span>
            {brandName}
          </Link>

          <div className="hidden md:block">
            <NavLinks
              items={navItems}
              pathname={pathname}
              hovered={hovered}
              layoutId={`nav-pill-${desktopId}`}
              reduceMotion={reduceMotion}
              onHover={setHovered}
              onSelect={() => setOpen(false)}
            />
          </div>

          <Link href={cta.href} className={cn(ctaClasses, "hidden md:inline-flex")}>
            {cta.label}
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent md:hidden"
          >
            <span aria-hidden="true" className="relative block h-3.5 w-5">
              <span className={cn("absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-[top,transform,opacity] duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 top-1.5 block h-0.5 w-5 rounded-full bg-current transition-[top,transform,opacity] duration-200", open ? "scale-x-0 opacity-0" : "opacity-100")} />
              <span className={cn("absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-[top,transform,opacity] duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id={panelId}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
              transition={reduceMotion ? { duration: 0.1 } : SPRING}
              style={{ transformOrigin: "top center" }}
              className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-border bg-background/95 p-2 shadow-xl shadow-black/40 backdrop-blur-xl md:hidden"
            >
              <NavLinks
                items={navItems}
                pathname={pathname}
                hovered={hovered}
                layoutId={`nav-pill-${mobileId}`}
                vertical
                reduceMotion={reduceMotion}
                onHover={setHovered}
                onSelect={() => setOpen(false)}
              />
              <div className="mt-2 border-t border-border p-1 pt-3">
                <Link href={cta.href} className={cn(ctaClasses, "h-12 w-full")}>
                  {cta.label}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
