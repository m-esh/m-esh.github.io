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
            <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
              York Region posts our marks on TeachAssist, but it only shows
              them. My app also does the math: what a test will do to my mark,
              what I need to hit a goal, and my average for each university
              program.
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
                    "Every course and mark, plus an admission average for each university program.",
                },
                {
                  src: "/projects/teachassist/whatif.jpg",
                  alt: "What-if mode on Advanced Functions: a projected 85.1% against TeachAssist's 83.9%",
                  label: "Mark calculator",
                  caption:
                    "Add a test or change a mark and see the new course mark.",
                },
                {
                  src: "/projects/teachassist/need.jpg",
                  alt: "What do I need: a goal of 85% with a test and the final still to come, needing 93.9% on each",
                  label: "What do I need?",
                  caption:
                    "Set a goal and it shows the mark needed on what's left.",
                },
                {
                  src: "/projects/teachassist/weightings.jpg",
                  alt: "The Weightings sheet with Knowledge, Thinking, Communication and Application at 17.5 each and the Final at 30",
                  label: "Weightings",
                  caption:
                    "Change a course's weightings and every mark recalculates.",
                },
                {
                  src: "/projects/teachassist/guidance.jpg",
                  alt: "The Guidance tab showing three counsellors and their open appointment times for the day",
                  label: "Guidance booking",
                  caption:
                    "Book or cancel a guidance appointment from the counsellors' open times.",
                },
                {
                  src: "/projects/teachassist/theme.jpg",
                  alt: "The Courses screen in the Minecraft theme, with blocky type and a green segmented ring",
                  label: "Themes",
                  caption:
                    "Plain colours, or themes like Minecraft, Zelda and Portal.",
                },
              ]}
            />
            <p className="mt-6 text-sm text-muted-foreground">
              All marks in these screenshots are demo marks, not mine.
            </p>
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
                    body: "Shows new and changed marks every time it syncs.",
                  },
                  {
                    title: "Mark history",
                    body: "A chart of each course's mark after every evaluation.",
                  },
                  {
                    title: "Face ID and PIN",
                    body: "Lock it with Face ID or a PIN that encrypts everything.",
                  },
                  {
                    title: "Widgets",
                    body: "My average and courses on the Home Screen and Lock Screen.",
                  },
                  {
                    title: "Custom courses",
                    body: "Add courses TeachAssist doesn't list, and they count toward averages.",
                  },
                  {
                    title: "Hidden marks stay",
                    body: "If a teacher hides a course's marks, the app keeps the last ones it saw.",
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
                It started with my marks, the what-if calculator and the
                &ldquo;What do I need?&rdquo; calculator. Over the next month I added admission averages,
                mark charts, themes, custom courses, the widget, guidance
                booking and custom weightings. I built it with help from Claude.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                The hard part
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Reading the reports. Every teacher sets them up differently, and
                my Tech Design course first showed up as 0.0% because the app
                couldn&apos;t read its layout. When a report hides its weightings,
                the app works them out from the course mark. My login never
                leaves my phone except to sign in to TeachAssist.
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
