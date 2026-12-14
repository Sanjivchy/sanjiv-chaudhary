"use client";

// Ported from Magic UI "Blur Fade" (also on 21st.dev).
import { useRef } from "react";
import { motion, useInView, type MotionProps, type UseInViewOptions } from "motion/react";

type BlurFadeProps = MotionProps & {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  /** Wait until the element scrolls into view before animating. */
  inView?: boolean;
  inViewMargin?: UseInViewOptions["margin"];
  blur?: string;
  as?: "div" | "li";
};

export function BlurFade({
  children,
  className,
  duration = 0.5,
  delay = 0,
  offset = 12,
  direction = "up",
  inView = false,
  inViewMargin = "-60px",
  blur = "6px",
  as = "div",
  ...props
}: BlurFadeProps) {
  const ref = useRef(null);
  const Tag = as === "li" ? motion.li : motion.div;
  const seen = useInView(ref, { once: true, margin: inViewMargin });
  const visible = !inView || seen;
  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const start = direction === "right" || direction === "down" ? -offset : offset;

  return (
    <Tag
      ref={ref}
      initial={{ [axis]: start, opacity: 0, filter: `blur(${blur})` }}
      animate={visible ? { [axis]: 0, opacity: 1, filter: "blur(0px)" } : undefined}
      transition={{ delay: 0.04 + delay, duration, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}
