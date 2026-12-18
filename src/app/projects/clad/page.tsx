import type { Metadata } from "next";

import { ScrollProgress } from "@/components/scroll-progress";
import { CaseStudyNav } from "@/components/case-study-nav";
import { CaseStudyFooter } from "@/components/case-study-footer";
import { PhoneGallery } from "@/components/phone-gallery";

const sections = [
  { id: "look", label: "Look" },
  { id: "overview", label: "Overview" },
  { id: "how-it-works", label: "How it works" },
  { id: "process", label: "Process" },
];

export const metadata: Metadata = {
  title: "Clad",
  description:
    "An iPhone app that picks one outfit a morning from my own closet, for the weather, my mood and what I wore last week. Built with Claude, and it never leaves the phone.",
};

export default function CladPage() {
  return (
    <>
      <ScrollProgress />

      <CaseStudyNav sections={sections} />

      <main className="flex-1 pt-16">
        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="mx-auto flex max-w-3xl flex-col gap-5 px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Case Study · November 2026
            </span>
            <h1 className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Clad
            </h1>
            <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
              I built Clad so I could open it in the morning, tap Fancy,
              Casual or Comfy, and get one outfit from my own closet that
              fits the weather and isn&apos;t a repeat of last week. I made it
              with Claude&apos;s help, and it runs entirely on my phone.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 pt-5 text-sm sm:max-w-lg">
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Role</dt>
                <dd className="font-medium">Design &amp; build, with Claude</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Stack</dt>
                <dd className="font-medium">JavaScript, on-device AI</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Runs on</dt>
                <dd className="font-medium">iPhone home screen</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="look" className="relative scroll-mt-16 py-8 sm:py-10">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <PhoneGallery
              shots={[
                {
                  src: "/projects/clad/today.jpg",
                  alt: "Clad's Today screen: a forecast from -1 to 3 degrees, Casual selected, and the first pieces of the outfit",
                  label: "Today",
                  caption:
                    "Pick a mood and get one outfit for the hours I'm out, 9 to 5, with that day's temperatures right above it.",
                },
                {
                  src: "/projects/clad/outfit.jpg",
                  alt: "A suggested outfit of a puffer, cardigan, red flannel and khaki chinos, with its reasons and a Wear this button",
                  label: "The outfit",
                  caption:
                    "Every pick lists its reasons. Wear this logs it, the arrow brings a different option, and any piece can be swapped.",
                },
                {
                  src: "/projects/clad/valet.jpg",
                  alt: "A chat with Barnaby the fox, who answers that a jacket is needed and that a black bomber would work",
                  label: "The valet",
                  caption:
                    "Barnaby, one of four valets. The answers come from the outfit engine and my actual closet, so they're instant and work offline.",
                },
              ]}
              note="These screenshots use a made-up sample closet, not my real one."
            />
          </div>
        </section>

        <section id="overview" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                The idea
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                This is my second outfit app. The first, Loadout, was a list
                of outfits I already knew worked, sorted by mood and
                temperature. Clad works from single pieces instead and builds
                the outfits itself, so it can come up with combinations I
                wouldn&apos;t have saved on my own.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Adding clothes
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                I lay a piece flat on the floor and take a photo. The phone
                cuts the background away, reads the colours, and a small AI
                model running on the phone guesses the type, pattern and
                fabric. I confirm it with a tap. The models download once,
                and the photos never leave the phone.
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              How it picks
            </h2>
            <p className="mt-3 max-w-2xl text-balance leading-relaxed text-muted-foreground">
              Mostly rules, the way someone who dresses well would think it
              through, with a little learning on top.
            </p>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-semibold tracking-tight">Rules first</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Some things are just wrong: shorts with a sweater, sandals
                  in the cold, two busy prints, a puffer in summer. Those are
                  ruled out. The rest get scored on colour, how dressy each
                  piece is, warmth for the day&apos;s forecast, and rain. It
                  even knows a collarless shirt under a closed sweater
                  doesn&apos;t show, so its colour shouldn&apos;t count.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-semibold tracking-tight">Then taste and variety</h3>
                <p className="leading-relaxed text-muted-foreground">
                  A small model on the phone learns from what I wear, skip,
                  swap and save. Then it keeps things fresh: the top always
                  changes from last time, the same top and bottom sit out for
                  about two weeks, and anything in the laundry is never
                  suggested.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Made with Claude
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              I made Clad with Claude&apos;s help in November, over 42 rounds
              of changes. The biggest thing that didn&apos;t work was the
              chat. The first version ran a small AI model right on the
              phone, and it either gave bad answers or crashed the app,
              because iPhone only gives a web app so much memory. So the
              valet now answers from Clad&apos;s own outfit engine instead.
              It knows my closet and the weather, it answers instantly, and
              it costs nothing.
            </p>
          </div>
        </section>

        <section className="relative py-16 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="max-w-2xl pt-8">
              <p className="leading-relaxed text-muted-foreground">
                There&apos;s no account to make and no server behind it. A
                backup is one file saved to iCloud, and the app reminds me
                once a month.
              </p>
            </div>
            <div className="mt-8">
              <CaseStudyFooter next={{ href: "/projects/sightline", label: "Sightline" }} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
