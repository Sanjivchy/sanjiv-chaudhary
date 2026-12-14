"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { site } from "@/data/site";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex min-h-12 max-w-full cursor-pointer items-center gap-3 rounded-full border border-border bg-card px-5 text-sm transition-colors duration-200 hover:border-foreground/30 sm:text-base"
    >
      <span className="truncate">{site.email}</span>
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center text-muted-foreground group-hover:text-foreground">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span key="ok" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
              <Check aria-hidden="true" className="h-4 w-4 text-emerald-400" />
            </motion.span>
          ) : (
            <motion.span key="copy" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
              <Copy aria-hidden="true" className="h-4 w-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
