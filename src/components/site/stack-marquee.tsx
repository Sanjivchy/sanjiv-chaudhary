import type { IconType } from "react-icons";
import { FaReact, FaVuejs, FaDocker } from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiNuxtdotjs,
  SiReactquery,
  SiD3Dotjs,
  SiSocketdotio,
  SiStripe,
  SiNestjs,
  SiPostgresql,
  SiRedis,
  SiVitest,
  SiShadcnui,
  SiZod,
  SiPwa,
  SiClaude,
  SiOpenai,
  SiGooglegemini,
  SiOllama,
  SiVite,
  SiGitlab,
} from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { Marquee } from "@/components/ui/marquee";

const rowOne: [string, IconType][] = [
  ["TypeScript", SiTypescript],
  ["React", FaReact],
  ["Next.js", SiNextdotjs],
  ["Vue 3", FaVuejs],
  ["Nuxt", SiNuxtdotjs],
  ["React Native", FaReact],
  ["Tailwind CSS", RiTailwindCssFill],
  ["shadcn/ui", SiShadcnui],
  ["TanStack Query", SiReactquery],
  ["Zod", SiZod],
  ["D3.js", SiD3Dotjs],
  ["PWA", SiPwa],
];

const rowTwo: [string, IconType][] = [
  ["Claude", SiClaude],
  ["OpenAI", SiOpenai],
  ["Gemini", SiGooglegemini],
  ["Ollama", SiOllama],
  ["Socket.IO", SiSocketdotio],
  ["Stripe", SiStripe],
  ["NestJS", SiNestjs],
  ["PostgreSQL", SiPostgresql],
  ["Redis", SiRedis],
  ["Vitest", SiVitest],
  ["Vite", SiVite],
  ["Docker", FaDocker],
  ["GitLab CI", SiGitlab],
];

function Chip({ label, Icon }: { label: string; Icon: IconType }) {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground">
      <Icon aria-hidden="true" className="h-4 w-4" />
      {label}
    </span>
  );
}

export function StackMarquee() {
  return (
    <div className="mask-fade-x relative flex flex-col gap-1" aria-label="Technologies I work with">
      <Marquee pauseOnHover className="[--duration:50s]">
        {rowOne.map(([label, Icon]) => (
          <Chip key={label} label={label} Icon={Icon} />
        ))}
      </Marquee>
      <Marquee pauseOnHover reverse className="[--duration:55s]">
        {rowTwo.map(([label, Icon]) => (
          <Chip key={label} label={label} Icon={Icon} />
        ))}
      </Marquee>
    </div>
  );
}
