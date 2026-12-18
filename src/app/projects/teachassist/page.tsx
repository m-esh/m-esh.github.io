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
  title: "TeachAssist App",
  description:
    "My own iPhone app for TeachAssist, where York Region posts marks: a what-if mark calculator, what I need on the next test, custom weightings, admission averages and guidance booking.",
};

export default function TeachAssistPage() {
  return (
    <>
      <ScrollProgress />

      <CaseStudyNav sections={sections} />

      <main className="flex-1 pt-16">
        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="mx-auto flex max-w-3xl flex-col gap-5 px-6 lg:px-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Case Study · 2026
            </span>
            <h1 className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              TeachAssist App
            </h1>
            {/* TeachAssist is the school board's own system, so the page says
                up front that this is an unofficial app for it. */}
            <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
              York Region posts all our marks on TeachAssist, and it only
              shows them. My app shows them and does the math: what a test
              will do to my mark, what I need to hit a goal, and my average
              for each university program. It&apos;s unofficial, not made by
              the school board.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 pt-5 text-sm sm:max-w-lg">
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Role</dt>
                <dd className="font-medium">Design &amp; build</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Stack</dt>
                <dd className="font-medium">React, TypeScript, Cloudflare</dd>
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
                  src: "/projects/teachassist/courses.jpg",
                  alt: "The Courses screen: an 88.6% average, a Top 6 admission average of 87.5%, and the semester's courses",
                  label: "Marks and averages",
                  caption:
                    "Every course with its mark, midterm, block and room. Under my average are admission averages, one per program, since each university counts different courses.",
                },
                {
                  src: "/projects/teachassist/whatif.jpg",
                  alt: "What-if mode on Advanced Functions: a projected 85.1% against TeachAssist's 83.9%",
                  label: "Mark calculator",
                  caption:
                    "What-if mode lets me add a test I haven't written or change a mark. Here a 92.5% on the next unit test takes 83.9% to 85.1%.",
                },
                {
                  src: "/projects/teachassist/need.jpg",
                  alt: "What do I need: a goal of 85% with a test and the final still to come, needing 93.9% on each",
                  label: "What do I need?",
                  caption:
                    "Pick a goal and say what's still coming. To finish this course at 85%, I'd need 93.9% on the next test and on the final.",
                },
                {
                  src: "/projects/teachassist/weightings.jpg",
                  alt: "The Weightings sheet with Knowledge, Thinking, Communication and Application at 17.5 each and the Final at 30",
                  label: "Weightings",
                  caption:
                    "If a course's split is missing or wrong, I type in the real one from the course outline and every mark recalculates.",
                },
                {
                  src: "/projects/teachassist/guidance.jpg",
                  alt: "The Guidance tab showing three counsellors and their open appointment times for the day",
                  label: "Guidance booking",
                  caption:
                    "Each counsellor's open times for the day. Tap one to book it, and cancel from the same screen.",
                },
                {
                  src: "/projects/teachassist/theme.jpg",
                  alt: "The Courses screen in the Minecraft theme, with blocky type and a green segmented ring",
                  label: "Themes",
                  caption:
                    "Plain colours, or themes based on Minecraft, Zelda, Portal, Subnautica, Red Dead and Cyberpunk.",
                },
              ]}
              note="These screenshots use the app's made-up test data, not my real marks."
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
                    title: "Updates",
                    body: "Every sync checks for new marks, changed marks, midterms and a moved average, and lists what's new.",
                  },
                  {
                    title: "Mark history",
                    body: "Each course has a chart of its mark after every evaluation, so I can see which test pulled it down.",
                  },
                  {
                    title: "Face ID and PIN",
                    body: "The app can lock behind Face ID or a PIN that encrypts everything on the phone. Ten wrong PINs erase it.",
                  },
                  {
                    title: "Widgets",
                    body: "My average and this semester's courses on the Home Screen and Lock Screen, without opening the app.",
                  },
                  {
                    title: "Custom courses",
                    body: "A course TeachAssist doesn't list can be added by hand with its code and mark, and it counts toward admission averages.",
                  },
                  {
                    title: "Hidden marks stay",
                    body: "When a teacher hides a course's marks on TeachAssist, the app keeps showing the last ones it saw.",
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
                How it grew
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                The first version showed my marks, ran what-if and worked out
                what I need. Over the next month I kept adding to it:
                admission averages, mark charts and the themes, then custom
                courses and the widget, and most recently guidance booking and
                weightings I can change for any course. I built it with help
                from Claude.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                The hard part
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Reading the reports. Every teacher sets them up a little
                differently, and my Tech Design course first came through as
                0.0% because the app couldn&apos;t read its layout yet. When a
                report doesn&apos;t list its weightings, the app works them
                out from the mark TeachAssist prints. My login stays on my
                phone and only ever goes to TeachAssist, through a small relay
                on my own Cloudflare account that keeps nothing.
              </p>
            </div>
          </div>
        </section>

        <section className="relative py-16 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <CaseStudyFooter next={{ href: "/projects/clad", label: "Clad" }} />
          </div>
        </section>
      </main>
    </>
  );
}
