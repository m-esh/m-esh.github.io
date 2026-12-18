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
  title: "TeachAssist App",
  description:
    "My own iPhone app for TeachAssist, where York Region posts marks: what-if marks, what I need on the next test, and admission averages per program. Built with Claude.",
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
                outright that this is an unofficial app for it. */}
            <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
              York Region posts every mark I get on TeachAssist. I check it a
              lot, so I made my own iPhone app for it with Claude&apos;s help:
              no ads, and my login never goes anywhere but TeachAssist itself.
              It&apos;s unofficial, not made by the school board.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 pt-5 text-sm sm:max-w-lg">
              <div className="flex flex-col gap-1">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Role</dt>
                <dd className="font-medium">Design &amp; build, with Claude</dd>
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

        <section id="look" className="relative scroll-mt-16 py-8 sm:py-10">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <PhoneGallery
              shots={[
                {
                  src: "/projects/teachassist/courses.jpg",
                  alt: "The Courses screen: an 88.6% average in a ring, a Top 6 admission average of 87.5%, and the semester's courses",
                  label: "Courses",
                  caption:
                    "Every course and mark, my overall average, and an admission average for each university program, since every program counts different courses.",
                },
                {
                  src: "/projects/teachassist/course.jpg",
                  alt: "Advanced Functions at 83.9%, with a midterm of 80% and a bar chart of each evaluation",
                  label: "One course",
                  caption:
                    "A course's mark, every evaluation, and how the mark has moved over time, all read straight from its TeachAssist report.",
                },
                {
                  src: "/projects/teachassist/theme.jpg",
                  alt: "The Courses screen in the Minecraft theme, with blocky type and a green segmented ring",
                  label: "Minecraft theme",
                  caption:
                    "Besides the plain colours there are themes for Minecraft, Zelda, Portal, Subnautica, Red Dead and Cyberpunk.",
                },
              ]}
              note="These screenshots use the app's made-up test data, not my real marks."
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
                TeachAssist shows my marks. The two
                questions I actually have before a test are what my mark
                becomes if it goes a certain way, and what I need on it to
                hit a goal. I wanted an app that opens straight to my marks
                and answers both.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                The hard part
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Reading the reports. Teachers set them up differently: some
                split marks into Knowledge, Thinking, Communication and
                Application, some only use Term and Final, and some use a
                newer expectations layout. My Tech Design course first showed
                up as 0.0% because the app couldn&apos;t read its layout yet.
                When a report doesn&apos;t list its weightings, the app works
                them out from the course mark TeachAssist prints.
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Marks on my phone, and nowhere else
            </h2>
            <p className="mt-3 max-w-2xl text-balance leading-relaxed text-muted-foreground">
              A web app isn&apos;t allowed to load TeachAssist&apos;s pages
              directly, so a tiny relay on my own Cloudflare account signs
              in, downloads the pages, hands them back and forgets
              everything. The phone does all the reading and the math.
            </p>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-semibold tracking-tight">What-if and &ldquo;What do I need?&rdquo;</h3>
                <p className="leading-relaxed text-muted-foreground">
                  What-if lets me add, change or remove evaluations and watch
                  the mark move. &ldquo;What do I need?&rdquo; takes a goal,
                  like 85%, and the evaluations still to come, and gives me
                  the score I need on them. Both use TeachAssist&apos;s own
                  formula, category by category.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-semibold tracking-tight">Private by design</h3>
                <p className="leading-relaxed text-muted-foreground">
                  My student number, password and marks are stored only on
                  my phone, and can be locked behind Face ID or a PIN that
                  encrypts all of it.
                  The relay only ever talks to TeachAssist, logs nothing and
                  keeps nothing.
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
              I made it with Claude&apos;s help over about four weeks, in 55
              rounds of changes. A lot of them were fixes: a report layout it
              couldn&apos;t read yet, PIN taps that didn&apos;t register when
              I typed fast. The rest is how it grew from a mark viewer into
              mark history charts, admission averages for each program, a
              Home Screen widget, booking guidance appointments, and a stack
              of game themes I added mostly for fun. If a course page ever
              comes in a layout it can&apos;t read, there&apos;s a button to
              share that page with my name and student number stripped out,
              so the reader can be fixed.
            </p>
          </div>
        </section>

        <section className="relative py-16 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="max-w-2xl pt-8">
              <p className="leading-relaxed text-muted-foreground">
                It reads the same pages I&apos;d see in a browser, then does
                the math TeachAssist doesn&apos;t.
              </p>
            </div>
            <div className="mt-8">
              <CaseStudyFooter next={{ href: "/projects/clad", label: "Clad" }} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
