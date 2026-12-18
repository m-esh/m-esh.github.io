import type { Metadata } from "next";

import { ScrollProgress } from "@/components/scroll-progress";
import { CaseStudyNav } from "@/components/case-study-nav";
import { CaseStudyFooter } from "@/components/case-study-footer";
import { PhoneGallery } from "@/components/phone-gallery";
import { FeatureGrid } from "@/components/feature-grid";

const sections = [
  { id: "features", label: "Features" },
  { id: "more", label: "And more" },
  { id: "story", label: "Story" },
];

export const metadata: Metadata = {
  title: "Clad",
  description:
    "An iPhone app that picks one outfit a morning from my own closet, for the weather and my mood, and learns what I like from every outfit I wear, skip or swap.",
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
              An iPhone app that gets me dressed in the morning. I tap Fancy,
              Casual or Comfy, and it picks one outfit from my own closet for
              the day&apos;s weather, skips what I wore last week, and learns
              what I like the more I use it.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 pt-5 text-sm sm:max-w-lg">
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Role</dt>
                <dd className="font-medium">Design &amp; build</dd>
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

        <section id="features" className="relative scroll-mt-16 py-8 sm:py-10">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <PhoneGallery
              shots={[
                {
                  src: "/projects/clad/today.jpg",
                  alt: "Clad's Today screen: a forecast from -1 to 3 degrees, Casual selected, and the first pieces of the outfit",
                  label: "Pick a mood",
                  caption:
                    "Fancy, Casual or Comfy. It reads the forecast for the hours I'm out, 9 to 5, and picks one outfit to match.",
                },
                {
                  src: "/projects/clad/outfit.jpg",
                  alt: "A suggested outfit of a puffer, cardigan, red flannel and khaki chinos, with its reasons and a Wear this button",
                  label: "It says why",
                  caption:
                    "Every pick lists its reasons, like red as the one accent and right for the temperature. Wear this logs it, the arrow brings another option.",
                },
                {
                  src: "/projects/clad/swap.jpg",
                  alt: "The swap sheet for a navy sweater, offering a cream sweater, charcoal cardigan or grey hoodie instead",
                  label: "Swap anything",
                  caption:
                    "Tap any piece to swap it for something else that works with the rest, or leave it off.",
                },
                {
                  src: "/projects/clad/valet.jpg",
                  alt: "A chat with Barnaby the fox, who answers that a jacket is needed and that a black bomber would work",
                  label: "Ask the valet",
                  caption:
                    "Ask whether something goes, if I need a jacket, or what to wear to an interview. The answers come from my actual closet, instantly and offline.",
                },
                {
                  src: "/projects/clad/leaders.jpg",
                  alt: "The Leaderboard: 6 days dressed, a 6-day weekday streak, 22 of 35 pieces worn, and the most worn clothes",
                  label: "Leaderboard",
                  caption:
                    "Days dressed, my weekday streak, my most worn clothes and outfits, and what's been gathering dust.",
                },
                {
                  src: "/projects/clad/settings.jpg",
                  alt: "Settings with six colour schemes, four valets, and Learned taste from 17 choices",
                  label: "Learns my taste",
                  caption:
                    "Every outfit I wear, skip or swap teaches it what I like. After one week here it had learned from 17 choices.",
                },
              ]}
              note="These screenshots use a made-up sample closet and a week of test mornings, not my real wardrobe."
            />
          </div>
        </section>

        <section id="more" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              And more
            </h2>
            <div className="mt-8">
              <FeatureGrid
                features={[
                  {
                    title: "Add clothes with a photo",
                    body: "I lay a piece on the floor and take a picture. The phone cuts out the background and guesses the type, colours, pattern and fabric.",
                  },
                  {
                    title: "Laundry",
                    body: "It counts how many times each piece has been worn since its last wash, and never suggests anything that's in the laundry.",
                  },
                  {
                    title: "No repeats",
                    body: "The top always changes from the last outfit, and the same top and bottom sit out for about two weeks.",
                  },
                  {
                    title: "Never together",
                    body: "Any two pieces I never want paired can be marked, and it won't put them in the same outfit again.",
                  },
                  {
                    title: "Hairstyles",
                    body: "Optionally, it suggests a hairstyle for the mood that holds up in wind and rain, and doesn't repeat yesterday's.",
                  },
                  {
                    title: "Four valets",
                    body: "Barnaby the fox, Humphrey the bulldog, Reginald the corgi or Ashworth the butler, each with their own voice.",
                  },
                ]}
              />
            </div>
          </div>
        </section>

        <section id="story" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Why I made it
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Clad is my second outfit app. The first, Loadout, was a list
                of outfits I already knew worked. This time I wanted it to
                start from the clothes and put outfits together itself, the
                way someone who dresses well would: no shorts with a sweater,
                one accent colour at most, and a jacket I can take off when
                the afternoon warms up. I built it with help from Claude in
                November.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                What didn&apos;t work
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                The chat. The first version ran a small AI model right on the
                phone, and it either gave bad answers or crashed, because
                iPhone only gives web apps so much memory. Now the valet
                answers from Clad&apos;s own outfit engine, which already
                knows my closet and the weather, so it&apos;s instant, free and
                works offline.
              </p>
            </div>
          </div>
        </section>

        <section className="relative py-16 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <CaseStudyFooter next={{ href: "/projects/kalimbinator", label: "Kalimbinator" }} />
          </div>
        </section>
      </main>
    </>
  );
}
