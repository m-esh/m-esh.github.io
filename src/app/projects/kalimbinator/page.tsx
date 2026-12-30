import type { Metadata } from "next";

import { TiltCard } from "@/components/tilt-card";
import { projectMetadata } from "@/lib/project-metadata";
import { CaseFigure } from "@/components/case-figure";
import { CaseStudyNav } from "@/components/case-study-nav";
import { CaseStudyFooter } from "@/components/case-study-footer";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "build", label: "The build" },
  { id: "process", label: "Process" },
];

export const metadata: Metadata = projectMetadata({
  slug: "kalimbinator",
  title: "Kalimbinator",
  description:
    "A hand-crank music box, built around a re-tuned kalimba and a custom 3D-printed drum, that plays the opening of the tenor saxophone solo from Omar Thomas' Come Sunday.",
});

export default function KalimbinatorPage() {
  return (
    <>
      <CaseStudyNav sections={sections} />

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 lg:px-8">
            <span className="text-sm text-muted-foreground">
              Independent Study, 2026
            </span>
            <h1 className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Kalimbinator
            </h1>
            <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
              A hand-crank music box that plays the opening of the tenor saxophone
              solo from Omar Thomas&apos; <em>Come Sunday</em>, built around a
              re-tuned kalimba and a drum I designed and 3D printed to pluck out
              the notes in sequence.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 pt-5 text-sm sm:max-w-md">
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">
                  Role
                </dt>
                <dd className="font-medium">Design, build &amp; tune</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">
                  Tools
                </dt>
                <dd className="font-medium">CAD, 3D printing</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">
                  Power
                </dt>
                <dd className="font-medium">Hand-crank</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Overview — dual column */}
        <section id="overview" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                A music box that plays <em>Come Sunday</em>
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                I wanted to build a device that could play a piece of music on its
                own. Rather than reaching for motors and microcontrollers to
                automate it, I looked to traditional music boxes for inspiration:
                mechanical instruments that turn the simple act of cranking a
                handle into a melody. That became the starting point for the
                Kalimbinator, a music box re-engineered around a kalimba to play
                the first phrase of the tenor solo from <em>Come Sunday</em>.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Starting from a real kalimba
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                I sourced a kalimba sized to fit my printer&apos;s build plate,
                disassembled it, and reworked its tines to the exact notes the
                solo needed. From there, the project became a CAD problem: design
                a drum and housing that could pluck those tines in the right order
                as it&apos;s turned by hand, then print, tune, and assemble the
                whole thing into a working instrument.
              </p>
            </div>
          </div>
        </section>

        {/* CAD render + demo */}
        <section id="build" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Six iterations to get the geometry right
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              The final assembly is a hand crank turning a drum studded with pegs,
              housed in a shell sized to wrap around the kalimba and hold it at an
              angle. Getting there took six rounds of CAD prototyping, working
              through how each peg needed to be placed and angled to strike its
              tine cleanly without the drum&apos;s pegs needing to extend so far
              that they&apos;d flex or catch.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <CaseFigure
                title="CAD render"
                caption={
                  <>
                    The sixth and final model, with the crank, the pegged drum and
                    the shell that holds the kalimba.
                  </>
                }
              >
                <TiltCard className="aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/kalimbinator/cad-render.png"
                    alt="3D rendered CAD model of the Kalimbinator showing the hand crank, peg drum, and kalimba housing"
                    className="size-full bg-secondary/40 object-contain p-4"
                  />
                </TiltCard>
              </CaseFigure>

              <CaseFigure
                title="The build, working"
                caption={
                  <>
                    Turning the crank rotates the drum, drawing each peg across a
                    tine in order and plucking out the opening notes of the solo,
                    just like the music boxes that inspired it.
                  </>
                }
              >
                <video
                  src="/projects/kalimbinator/demo.mp4"
                  className="aspect-[16/10] size-full object-cover"
                  controls
                  playsInline
                  preload="metadata"
                />
              </CaseFigure>
            </div>
          </div>
        </section>

        {/* Process — numbered rows instead of icon feature cards */}
        <section id="process" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              From sheet music to drum
            </h2>

            <ol className="mt-10 flex flex-col divide-y divide-border/40">
              <li className="grid gap-4 py-8 sm:grid-cols-[48px_1fr]">
                <span className="font-display text-lg font-semibold tabular-nums text-muted-foreground">1</span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight">Re-tuning the kalimba</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    I disassembled a kalimba sized to fit my printer&apos;s build
                    plate, transposed the solo from tenor saxophone into concert
                    pitch, and rebuilt it with only the tines the piece required.
                    Each one was tuned to match, then arranged from lowest to
                    highest so the drum could be angled without the pegs needing to
                    extend too far.
                  </p>
                </div>
              </li>

              <li className="grid gap-4 py-8 sm:grid-cols-[48px_1fr]">
                <span className="font-display text-lg font-semibold tabular-nums text-muted-foreground">2</span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight">Modeling the mechanism</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Working from the sheet music, I mapped each note onto the drum
                    in CAD and worked through six prototypes before landing on a
                    model that matched the real kalimba&apos;s geometry and held
                    every peg at the angle it needed to play cleanly.
                  </p>
                </div>
              </li>

              <li className="grid gap-4 py-8 sm:grid-cols-[48px_1fr]">
                <span className="font-display text-lg font-semibold tabular-nums text-muted-foreground">3</span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight">Printing &amp; assembly</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    The full housing and drum came out of a single six-hour print,
                    and the assembly was mostly a matter of gluing the pieces into
                    place. After test-running it, I noticed a gap between the drum
                    and the kalimba and printed a separate spacer to close it so
                    the pegs could reach the tines. It doesn&apos;t play
                    perfectly, but it plays the phrase.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* Closing */}
        <section className="relative py-16 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <CaseStudyFooter next={{ href: "/projects/chopstick-ring", label: "Chopstick Ring" }} />
          </div>
        </section>
      </main>
    </>
  );
}
