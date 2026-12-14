"use client";

// Ported from Magic UI "Magic Card" (also on 21st.dev): a border and glow that follow the cursor.
import { useCallback } from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";

type MagicCardProps = {
  children?: React.ReactNode;
  className?: string;
  gradientSize?: number;
  /** HSL triple without hsl(), e.g. "213 94% 68%". */
  glow?: string;
};

export function MagicCard({
  children,
  className,
  gradientSize = 260,
  glow = "213 94% 68%",
}: MagicCardProps) {
  const x = useMotionValue(-gradientSize);
  const y = useMotionValue(-gradientSize);

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
    },
    [x, y],
  );
  const onLeave = useCallback(() => {
    x.set(-gradientSize);
    y.set(-gradientSize);
  }, [x, y, gradientSize]);

  const border = useMotionTemplate`
    linear-gradient(hsl(var(--card)) 0 0) padding-box,
    radial-gradient(${gradientSize}px circle at ${x}px ${y}px, hsl(${glow} / 0.9), hsl(var(--border)) 100%) border-box`;
  const fill = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${x}px ${y}px, hsl(${glow} / 0.08), transparent 100%)`;

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ background: border }}
      className={cn("group relative isolate overflow-hidden border border-transparent", className)}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: fill }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-20 h-full">{children}</div>
    </motion.div>
  );
}
