import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";
import { BorderBeam } from "@/components/ui/border-beam";
import { ContactForm } from "@/components/site/contact-form";
import { CopyEmail } from "@/components/site/copy-email";
import { SocialLinks } from "@/components/site/social-links";
import { LocalTime } from "@/components/site/local-time";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sanjiv Chaudhary about roles, freelance projects or collaborations.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-36 sm:px-8 sm:pt-44">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <BlurFade>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Contact</p>
          </BlurFade>
          <h1 className="mt-4 text-balance text-5xl font-medium leading-[1.02] tracking-[-0.03em] sm:text-7xl">
            <TextAnimate as="span" delay={0.1} className="block">
              Let&apos;s build
            </TextAnimate>
            <TextAnimate as="span" delay={0.25} className="block" segmentClassName="font-serif font-normal italic text-primary">
              something good.
            </TextAnimate>
          </h1>
          <BlurFade delay={0.4}>
            <p className="mt-6 max-w-md text-pretty text-lg text-muted-foreground">
              Hiring for a frontend role, planning a product, or need a hand with React, Next.js or Vue? I usually reply
              within a day.
            </p>
          </BlurFade>

          <BlurFade delay={0.5} className="mt-10 space-y-6">
            <CopyEmail />
            <SocialLinks />
            <ul className="space-y-3 pt-4 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <MapPin aria-hidden="true" className="h-4 w-4" />
                {site.location}
              </li>
              <li className="flex items-center gap-3">
                <Clock aria-hidden="true" className="h-4 w-4" />
                <span>
                  Local time <LocalTime />
                </span>
              </li>
            </ul>
          </BlurFade>
        </div>

        <BlurFade delay={0.35}>
          <div className="relative rounded-[2rem] border border-border bg-card p-6 sm:p-10">
            <BorderBeam size={140} duration={12} />
            <h2 className="mb-8 text-2xl font-medium tracking-tight">Send a message</h2>
            <ContactForm />
          </div>
        </BlurFade>
      </div>
    </div>
  );
}
