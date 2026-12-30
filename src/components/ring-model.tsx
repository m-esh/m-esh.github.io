"use client";

import * as React from "react";

import type { RingScene } from "@/components/ring-scene";
import { reducedMotion, useRingDrag } from "@/components/use-ring-drag";
import { cn } from "@/lib/utils";

// The Chopstick Ring in the hero: drag to turn it, tap or press the button to
// fold it. It unfolds once when it's first seen, then only moves when asked.
export function RingModel() {
  const stage = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const ring = React.useRef<RingScene | null>(null);
  const [status, setStatus] = React.useState<"loading" | "ready" | "failed">("loading");
  const [open, setOpen] = React.useState(true);

  React.useEffect(() => {
    let gone = false;
    let seen: IntersectionObserver | null = null;
    let intro: MutationObserver | null = null;

    import("@/components/ring-scene")
      .then(({ createRingScene }) => (gone || !canvas.current ? null : createRingScene(canvas.current)))
      .then((scene) => {
        if (!scene) return;
        if (gone) return scene.dispose();
        ring.current = scene;
        setStatus("ready");
        if (reducedMotion()) return scene.setOpen(true, true);

        // Unfold once it's on screen and the intro is out of the way.
        const root = document.documentElement;
        let visible = false;
        const unfold = () => {
          if (!visible || root.dataset.introPlaying) return;
          seen?.disconnect();
          intro?.disconnect();
          scene.setOpen(true);
        };
        seen = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            unfold();
          },
          { threshold: 0.5 }
        );
        intro = new MutationObserver(unfold);
        intro.observe(root, { attributeFilter: ["data-intro-playing"] });
        if (stage.current) seen.observe(stage.current);
      })
      .catch(() => {
        if (!gone) setStatus("failed");
      });

    return () => {
      gone = true;
      seen?.disconnect();
      intro?.disconnect();
      ring.current?.dispose();
      ring.current = null;
    };
  }, []);

  const toggle = () => {
    ring.current?.setOpen(!open, reducedMotion());
    setOpen(!open);
  };

  const dragHandlers = useRingDrag(ring, toggle);

  return (
    <div className="flex flex-col">
      <div
        ref={stage}
        role="group"
        tabIndex={status === "ready" ? 0 : undefined}
        aria-label="3D model of the Chopstick Ring. Use the arrow keys to turn it."
        {...dragHandlers}
        className="focus-ring relative h-[19rem] w-full cursor-grab touch-pan-y select-none rounded-xl active:cursor-grabbing sm:h-[26rem] lg:h-[31rem]"
      >
        <canvas
          ref={canvas}
          aria-hidden
          className={cn(
            // Wider than its column, so the ring isn't boxed in by the layout.
            "pointer-events-none absolute left-1/2 top-1/2 h-[116%] w-[calc(100%+3rem)] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-[var(--motion-base)] lg:h-[125%] lg:w-[135%]",
            status !== "ready" && "opacity-0"
          )}
        />
        {status === "failed" && <Still />}
        <noscript>
          <Still />
        </noscript>
      </div>

      {/* Fixed height so nothing shifts when the button arrives. */}
      <div className="relative flex h-11 justify-center">
        {status === "ready" && (
          <button
            type="button"
            onClick={toggle}
            className="focus-ring h-11 min-w-24 shrink-0 rounded-full border border-border px-5 text-sm font-medium transition-[background-color,transform] duration-[var(--motion-fast)] ease-[var(--ease-out)] hover:bg-card active:scale-[0.97]"
          >
            {open ? "Fold it" : "Open it"}
          </button>
        )}
      </div>
    </div>
  );
}

// Shown when WebGL or JavaScript isn't available.
function Still() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/models/chopstick-ring.webp"
      alt="The Chopstick Ring, open: a square chopstick hinged to a short bracket with a finger ring under it"
      className="absolute inset-0 size-full object-contain"
    />
  );
}
