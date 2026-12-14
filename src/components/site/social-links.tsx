import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiGitlab } from "react-icons/si";
import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "GitHub", href: site.socials.github, Icon: FaGithub, external: true },
  { label: "GitLab", href: site.socials.gitlab, Icon: SiGitlab, external: true },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: FaLinkedinIn, external: true },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail, external: false },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-200 hover:border-foreground/30 hover:bg-accent hover:text-foreground"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
