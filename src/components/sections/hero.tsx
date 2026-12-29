"use client";

import { ArrowUpRight, Mail } from "lucide-react";

import { Magnetic } from "@/components/magnetic";
import { RingModel } from "@/components/ring-model";
import { useScrollTo } from "@/components/smooth-scroll";
import { profile } from "@/data/profile";

export function Hero() {
  const scrollTo = useScrollTo();

  return (
    // 92svh rather than a full viewport: the next section peeks above the
    // fold, so the hero still fills the screen but the work below is visibly
    // there rather than a scroll into the unknown.
    <section
      id="top"
      className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden pt-16"
    >
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 py-12 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <h1 className="animate-fade-up max-w-2xl text-balance font-display text-[clamp(2.5rem,6.4vw,4.25rem)] font-semibold leading-[1.04] tracking-tight">
            Ideas are better when you can hold them
          </h1>

          <p
            style={{ animationDelay: "0.12s" }}
            className="animate-fade-up mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {profile.heroLine}
          </p>

          <div
            style={{ animationDelay: "0.2s" }}
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-3"
          >
            {/* One solid action and one quiet link. The pair of glossy pills
                with outer glow read as generic; a single filled button gives
                the hierarchy without the decoration. It points past the
                projects, since those are already the next thing on the page. */}
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo("#about")}
                className="focus-ring group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow-[inset_0_1px_0_0_oklch(1_0_0/0.28)] transition-[background-color,transform] duration-[var(--motion-base)] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px hover:bg-primary/90 active:translate-y-0 active:scale-[0.98] active:duration-[var(--motion-fast)]"
              >
                Read about me
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-[var(--motion-base)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="focus-ring inline-flex h-12 items-center gap-2 rounded-full px-3 text-base font-medium text-muted-foreground transition-colors duration-[var(--motion-base)] hover:text-foreground"
            >
              <Mail aria-hidden className="size-4" /> Contact me
            </button>
          </div>
        </div>

        <RingModel />
      </div>
    </section>
  );
}
