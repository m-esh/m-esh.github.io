import { Mail } from "lucide-react";

import { LinkedInIcon } from "@/components/icons";

import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { SectionHeading } from "@/components/section-heading";
import { LocalTime } from "@/components/site-status";
import { CopyEmail } from "@/components/copy-email";

const socials = [{ label: "LinkedIn", href: profile.socials.linkedin, icon: LinkedInIcon }];

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          title="Contact me"
          description="If you're working on something mechanical, electronic, or somewhere in between, I'd like to hear about it. Questions about any of these projects are welcome too."
        />

        <div className="mt-9 flex flex-col items-start gap-6">
          <Magnetic>
            <Button size="lg" asChild>
              <a href={`mailto:${profile.email}`}>
                <Mail aria-hidden /> Email me directly
              </a>
            </Button>
          </Magnetic>

          {/* Selectable plain text, plus a copy button that never replaces it. */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="select-all text-muted-foreground">
              {profile.email}
            </span>
            <CopyEmail email={profile.email} />
          </div>

          <div className="flex items-center gap-6">
            {socials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="focus-ring inline-flex items-center gap-2 rounded-lg py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <link.icon className="size-4" aria-hidden /> {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-16 flex max-w-6xl flex-col gap-3 border-t border-border/30 px-6 pt-8 text-xs text-muted-foreground sm:flex-row sm:justify-between lg:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}.
        </p>
        <LocalTime className="text-xs" />
      </footer>
    </section>
  );
}
