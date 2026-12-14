"use client";

// Ported from Magic UI "Text Animate" (also on 21st.dev), trimmed to the blur-in-up preset.
import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

const tags = {
  h1: motion.h1,
  h2: motion.h2,
  p: motion.p,
  span: motion.span,
} as const;

type TextAnimateProps = {
  children: string;
  as?: keyof typeof tags;
  by?: "word" | "character";
  className?: string;
  segmentClassName?: string;
  delay?: number;
  startOnView?: boolean;
};

const item: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function TextAnimate({
  children,
  as = "p",
  by = "word",
  className,
  segmentClassName,
  delay = 0,
  startOnView = false,
}: TextAnimateProps) {
  const Tag = tags[as];
  const segments = by === "word" ? children.split(/(\s+)/) : children.split("");
  const container: Variants = {
    hidden: {},
    show: { transition: { delayChildren: delay, staggerChildren: by === "word" ? 0.05 : 0.025 } },
  };

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      {...(startOnView
        ? { whileInView: "show", viewport: { once: true, margin: "-40px" } }
        : { animate: "show" })}
      aria-label={children}
    >
      {segments.map((segment, i) =>
        /^\s+$/.test(segment) ? (
          " "
        ) : (
          <motion.span
            key={i}
            variants={item}
            aria-hidden="true"
            className={cn("inline-block", segmentClassName)}
          >
            {segment}
          </motion.span>
        ),
      )}
    </Tag>
  );
}
