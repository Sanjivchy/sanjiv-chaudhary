"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

function now() {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: site.timeZone,
  }).format(new Date());
}

/** Current time in Kathmandu, rendered after mount to avoid a hydration mismatch. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    setTime(now());
    const id = setInterval(() => setTime(now()), 30_000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time ? `${time} NPT` : "NPT"}</span>;
}
