import type { Metadata } from "next";

import { TiltCard } from "@/components/tilt-card";
import { projectMetadata } from "@/lib/project-metadata";
import { CaseFigure } from "@/components/case-figure";
import { CaseStudyNav } from "@/components/case-study-nav";
import { CaseStudyFooter } from "@/components/case-study-footer";
import { PartsModel, type Part } from "./parts-model";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "how-it-works", label: "How it works" },
  { id: "parts", label: "Parts" },
];

export const metadata: Metadata = projectMetadata({
  slug: "chopstick-ring",
  title: "Chopstick Ring",
  description:
    "A finger-worn chopstick that flips between an eating utensil and a flat fold against your fingers, sketched, modeled in CAD, 3D printed, and assembled by hand.",
});

const parts: Part[] = [
  {
    id: "arm",
    name: "Chopstick arm",
    blurb: "The 150 mm length that does the eating.",
    drawing: {
      src: "/projects/chopstick-ring/cad-sheet-2-arm.jpg",
      alt: "Orthographic CAD sheet of the chopstick arm component with dimensions",
      title: "Chopstick arm, sheet 2 of 6",
      description:
        "The 150 mm arm. Its forked end turns on a Ø4 mm hole, and the Ø6.5 mm pocket holds one of the two magnets.",
    },
  },
  {
    id: "bracket",
    name: "Hinge bracket",
    blurb: "Joins the ring to the arm.",
    drawing: {
      src: "/projects/chopstick-ring/cad-sheet-3-bracket.jpg",
      alt: "Orthographic CAD sheet of the hinge bracket component with dimensions",
      title: "Hinge bracket, sheet 3 of 6",
      description:
        "A 50 mm body with a slot underneath for the ring. The two 1 mm cheeks hold the hinge, and a Ø6.5 mm pocket on top holds the other magnet.",
    },
  },
  {
    id: "ring",
    name: "Finger ring",
    blurb: "The part you wear.",
    drawing: {
      src: "/projects/chopstick-ring/cad-sheet-4-ring.jpg",
      alt: "Orthographic CAD sheet of the finger ring component with dimensions",
      title: "Finger ring, sheet 4 of 6",
      description:
        "Ø25.5 mm outside and Ø21.5 mm inside, printed as its own part.",
    },
  },
  {
    id: "pin",
    name: "Pivot pin",
    blurb: "Goes in from one side of the hinge.",
    drawing: {
      src: "/projects/chopstick-ring/cad-sheet-5-pin.jpg",
      alt: "Orthographic CAD sheet of the pivot pin component, drawn at 8:1 scale",
      title: "Pivot pin, sheet 5 of 6",
      description:
        "A Ø1.5 mm shaft, 9 mm long, on a Ø6 mm head. Drawn at 8:1 so the dimensions are readable.",
    },
  },
  {
    id: "bushing",
    name: "Bushing",
    blurb: "The sleeve the pin slides into.",
    drawing: {
      src: "/projects/chopstick-ring/cad-sheet-6-bushing.jpg",
      alt: "Orthographic CAD sheet of the pivot bushing component, drawn at 8:1 scale",
      title: "Bushing, sheet 6 of 6",
      description:
        "A Ø3.8 mm sleeve with a Ø6 mm flange. The arm turns on this instead of on the pin.",
    },
  },
  {
    id: null,
    name: "All together",
    blurb: "The finished ring, 208 mm end to end.",
    drawing: {
      src: "/projects/chopstick-ring/cad-sheet-1-overview.jpg",
      alt: "Orthographic CAD sheet showing the full Chopstick Ring assembly with overall dimensions",
      title: "Assembly, sheet 1 of 6",
      description: "Front, side and isometric views of the whole ring: 208 mm long, 25.5 mm across the ring.",
    },
  },
];

export default function ChopstickRingPage() {
  return (
    <>
      <CaseStudyNav sections={sections} />

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 lg:px-8">
            <span className="text-sm text-muted-foreground">2025</span>
            <h1 className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Chopstick Ring
            </h1>
            <p className="max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
              A finger-worn chopstick that flips from an eating utensil to a flat fold
              against your fingers in one motion, so you can eat lunch at your desk
              without getting food on your hands or your keyboard.
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-4 pt-5 text-sm sm:max-w-md">
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Role</dt>
                <dd className="font-medium">Design &amp; build</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Tools</dt>
                <dd className="font-medium">CAD, 3D printing</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-muted-foreground">Parts</dt>
                {/* Five distinct parts are modeled and dimensioned (arm,
                    bracket, ring, pin, bushing) across six drawing sheets, the
                    first being the assembly overview. The old "6-piece" figure
                    matched the sheet count, not the part count. */}
                <dd className="font-medium">5 modeled parts</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Overview */}
        <section id="overview" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Lunch at a keyboard
              </h2>
              <p className="text-balance leading-relaxed text-muted-foreground">
                Eating lunch at a desk usually means a trade-off: eat with your hands and
                risk leaving food residue on your keyboard, or set your work aside
                entirely. Neither option is great when you&apos;re trying to get through the
                day without a break in focus, or in your meal.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                A chopstick you wear
              </h2>
              <p className="text-balance leading-relaxed text-muted-foreground">
                The Chopstick Ring lives on two fingers. A pivoting arm swings down into
                an eating position when you need it, then folds back flat against your
                hand when you don&apos;t, staying clean, out of the way, and always within reach. I
                worked through the geometry in CAD, dimensioned every part, then
                3D printed and hand-assembled the prototype with metal pins and rings.
              </p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Two positions, one hinge
            </h2>
            <p className="mt-3 max-w-2xl text-balance leading-relaxed text-muted-foreground">
              The whole design comes down to a single pivot. Rotate the arm one way and
              it&apos;s a utensil; rotate it back and it&apos;s out of your way.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <CaseFigure
                title="Eating mode"
                caption={
                  <>
                    Pivot the arm down and the two halves meet at an angle you can pinch
                    food with, just like a normal pair of chopsticks, except they never
                    leave your hand.
                  </>
                }
              >
                <TiltCard className="aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/chopstick-ring/prototype-typing-mode.jpg"
                    alt="The Chopstick Ring pivoted down into its eating position"
                    className="size-full object-cover"
                  />
                </TiltCard>
              </CaseFigure>

              <CaseFigure
                title="Typing mode"
                caption={
                  <>
                    Swing the arm back flat against your fingers and a pair of small
                    embedded magnets click into place, holding it snug against your hand
                    so it stays put, out of the way and ready, while you type.
                  </>
                }
              >
                <TiltCard className="aspect-[16/10]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/chopstick-ring/prototype-eating-mode.jpg"
                    alt="The Chopstick Ring opened flat into its resting position"
                    className="size-full object-cover"
                  />
                </TiltCard>
              </CaseFigure>
            </div>
          </div>
        </section>

        {/* Parts */}
        <section id="parts" className="relative scroll-mt-16 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Five parts, six drawings
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              I drew and dimensioned every part before printing it. Tap one to
              see its CAD sheet, or drag to turn the whole thing.
            </p>

            <div className="mt-6">
              <PartsModel parts={parts} />
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="relative py-16 sm:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <CaseStudyFooter next={{ href: "/projects/sightline", label: "Sightline" }} />
          </div>
        </section>
      </main>
    </>
  );
}
