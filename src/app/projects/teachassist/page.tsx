import type { Metadata } from "next";

import { projectMetadata } from "@/lib/project-metadata";
import { CaseStudyNav } from "@/components/case-study-nav";
import { CaseStudyFooter } from "@/components/case-study-footer";
import { PhoneGallery } from "@/components/phone-gallery";
import { FeatureGrid } from "@/components/feature-grid";
import { NeedCalculator } from "./need-calculator";

const sections = [
  { id: "features", label: "Features" },
  { id: "try", label: "Try it" },
  { id: "more", label: "And more" },
  { id: "story", label: "Story" },
];

export const metadata: Metadata = projectMetadata({
  slug: "teachassist",
  title: "Teach Assist++",
  description:
    "My own app for TeachAssist, where York Region posts marks: a what-if mark calculator, what I need on the next test, custom weightings, admission averages and guidance booking.",
});

export default function TeachAssistPage() {
  return (
    <>
      <CaseStudyNav sections={sections} />

      <main className="flex-1 pt-16">
        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="mx-auto flex max-w-3xl flex-col gap-5 px-6 lg:px-8">
            <span className="text-sm text-muted-foreground">
              2026
            </span>
            <h1 className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Teach Assist++
            </h1>
            <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
              York Region posts our marks on TeachAssist, but it only shows
              them. My app also does the math: what a test will do to my mark,
              what I need to hit a goal, and my average for each university
              program.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 pt-5 text-sm sm:max-w-lg">
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Role</dt>
                <dd className="font-medium">Design &amp; build</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Stack</dt>
                <dd className="font-medium">React, TypeScript, Cloudflare</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Runs on</dt>
                <dd className="font-medium">Phone and computer</dd>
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
                  alt: "The Courses screen: an 87.2% average with its history since September, and a Top 6 admission average of 87.3%",
                  label: "Marks and averages",
                  caption:
                    "Every mark and how it has moved, plus an admission average for each university program.",
                },
                {
                  src: "/projects/teachassist/need.jpg",
                  alt: "What do I need: a goal of 90% with one test and the final left, needing 95.9% on both",
                  label: "What do I need?",
                  caption:
                    "Set a goal and say what's left, like one test and the final. It gives the score to aim for.",
                },
                {
                  src: "/projects/teachassist/whatif.jpg",
                  alt: "What-if mode on Advanced Functions: a made-up test moves the mark from 85.1% to 87.3%",
                  label: "Mark calculator",
                  caption:
                    "Try a mark before the test happens and see the course mark before and after.",
                },
                {
                  src: "/projects/teachassist/weightings.jpg",
                  alt: "The Weightings sheet: Knowledge 25, Thinking 15, Communication 10, Application 20 and Final 30",
                  label: "Weightings",
                  caption:
                    "Match them to the course outline and every mark recalculates.",
                },
                {
                  src: "/projects/teachassist/guidance.jpg",
                  alt: "The Guidance tab showing counsellors and their open appointment times for the day",
                  label: "Guidance booking",
                  caption:
                    "Flip through the days, then book or cancel one of the counsellors' open times.",
                },
                {
                  src: "/projects/teachassist/theme.jpg",
                  alt: "The Courses screen in the Krillion theme, with a pixel sky, cyan frames and terminal type",
                  label: "Themes",
                  caption:
                    "Ten colours and seven game themes, including Minecraft, Portal and this one, Krillion.",
                },
              ]}
            />
            <figure className="mt-12 flex flex-col gap-4 sm:mt-16">
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/projects/teachassist/computer.jpg"
                  alt="Teach Assist++ on a computer: a sidebar on the left, the average and its history in the middle, and the course list on the right"
                  width={1920}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground">
                  On a computer
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">
                  The same app spreads out to fill the window, with a sidebar
                  and keyboard support.
                </span>
              </figcaption>
            </figure>
            <p className="mt-8 text-sm text-muted-foreground">
              All marks in these screenshots are demo marks, not mine.
            </p>
          </div>
        </section>

        <section id="try" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              What do I need?
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A simple version of the app&apos;s calculator. Try your own marks.
            </p>
            <div className="mt-8">
              <NeedCalculator />
            </div>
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
                    title: "Test details",
                    body: "Tap a test for its sections, the feedback, and what it did to the mark.",
                  },
                  {
                    title: "Face ID and PIN",
                    body: "Lock it with Face ID or a PIN. Setting a PIN encrypts what it saves.",
                  },
                  {
                    title: "Widgets",
                    body: "An average and courses on the iPhone Home Screen and Lock Screen.",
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
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-3 lg:px-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Why it&apos;s better
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                TeachAssist only shows the marks. The app stays signed in,
                opens straight to my courses, shows what changed since last
                time, and does the math for me. I started it in November with
                help from Claude, and it&apos;s how I check my marks now.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Booking guidance
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Guidance appointments are booked through a box on
                TeachAssist&apos;s main page. I added a button that sends me
                a copy of that page with names and student numbers stripped
                out, and built booking around it. Now I can see each
                counsellor&apos;s open times, book one and cancel it without
                opening the website.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Friends use it
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                I&apos;ve shared it with friends, so it has to read their
                courses as well, and every teacher sets up reports
                differently. If a course looks wrong, they tap a button to
                send me that page, anonymised, and I fix the reader. There&apos;s
                also a demo account with made-up marks, so I can show someone
                the app without showing them mine.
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
