"use client";

// Ported from Aceternity UI "Spotlight (new)" (also on 21st.dev): two slow, drifting light beams.
import { motion, useReducedMotion } from "motion/react";

const first =
  "radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(213, 100%, 85%, .09) 0, hsla(213, 100%, 55%, .025) 50%, hsla(213, 100%, 45%, 0) 80%)";
const second =
  "radial-gradient(50% 50% at 50% 50%, hsla(213, 100%, 85%, .06) 0, hsla(213, 100%, 55%, .02) 80%, transparent 100%)";
const third =
  "radial-gradient(50% 50% at 50% 50%, hsla(213, 100%, 85%, .04) 0, hsla(213, 100%, 45%, .02) 80%, transparent 100%)";

function Beams({ side, xOffset }: { side: "left" | "right"; xOffset: number }) {
  const reduce = useReducedMotion();
  const sign = side === "left" ? 1 : -1;
  const rotate = side === "left" ? -45 : 45;
  const origin = side === "left" ? "origin-top-left left-0" : "origin-top-right right-0";

  return (
    <motion.div
      animate={reduce ? undefined : { x: [0, sign * xOffset, 0] }}
      transition={{ duration: 7, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      className={`pointer-events-none absolute top-0 h-screen w-screen ${side === "left" ? "left-0" : "right-0"}`}
    >
      <div
        style={{ transform: `translateY(-350px) rotate(${rotate}deg)`, background: first, width: 560, height: 1380 }}
        className={`absolute top-0 ${side === "left" ? "left-0" : "right-0"}`}
      />
      <div
        style={{ transform: `rotate(${rotate}deg) translate(${sign * 5}%, -50%)`, background: second, width: 240, height: 1380 }}
        className={`absolute top-0 ${origin}`}
      />
      <div
        style={{ transform: `rotate(${rotate}deg) translate(${sign * -180}%, -70%)`, background: third, width: 240, height: 1380 }}
        className={`absolute top-0 ${origin}`}
      />
    </motion.div>
  );
}

export function Spotlight() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <Beams side="left" xOffset={100} />
      <Beams side="right" xOffset={100} />
    </motion.div>
  );
}
