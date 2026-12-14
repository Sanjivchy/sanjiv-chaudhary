import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <BlurFade inView className={cn("mb-10 flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h2 className="mt-3 text-balance text-3xl font-medium tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-pretty text-muted-foreground">{description}</p>}
      </div>
      {action}
    </BlurFade>
  );
}
