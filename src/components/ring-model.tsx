"use client";

import * as React from "react";
import Link from "next/link";

import type { RingScene } from "@/components/ring-scene";
import { cn } from "@/lib/utils";

const RADIANS_PER_PIXEL = 0.009;
const TAP_DISTANCE = 8;
const KEY_TURN = Math.PI / 12;

type Drag = { x: number; y: number; moved: number; time: number; vx: number; vy: number };

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The Chopstick Ring in the hero: drag to turn it, tap or press the button to
// fold it. It unfolds once when it's first seen, then only moves when asked.
export function RingModel() {
  const stage = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const ring = React.useRef<RingScene | null>(null);
  const drag = React.useRef<Drag | null>(null);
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

  const onPointerDown = (e: React.PointerEvent) => {
    if (!e.isPrimary || e.button !== 0) return;
    // Touch isn't captured: vertical swipes still belong to the page.
    if (e.pointerType === "mouse") e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, moved: 0, time: e.timeStamp, vx: 0, vy: 0 };
    ring.current?.turn(0, 0);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !e.isPrimary) return;
    const dx = e.clientX - d.x;
    const dy = e.pointerType === "mouse" ? e.clientY - d.y : 0;
    const dt = Math.max(e.timeStamp - d.time, 1) / 1000;
    d.vx = d.vx * 0.6 + (dx / dt) * 0.4;
    d.vy = d.vy * 0.6 + (dy / dt) * 0.4;
    d.moved += Math.abs(dx) + Math.abs(e.clientY - d.y);
    d.x = e.clientX;
    d.y = e.clientY;
    d.time = e.timeStamp;
    ring.current?.turn(dx * RADIANS_PER_PIXEL, dy * RADIANS_PER_PIXEL);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved < TAP_DISTANCE) return toggle();
    // A pause before letting go means "leave it there", not a flick.
    if (e.timeStamp - d.time > 80 || reducedMotion()) return;
    ring.current?.coast(d.vx * RADIANS_PER_PIXEL, d.vy * RADIANS_PER_PIXEL);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const turn = {
      ArrowLeft: [-KEY_TURN, 0],
      ArrowRight: [KEY_TURN, 0],
      ArrowUp: [0, -KEY_TURN],
      ArrowDown: [0, KEY_TURN],
    }[e.key];
    if (!turn) return;
    e.preventDefault();
    ring.current?.turn(turn[0], turn[1]);
  };

  return (
    <figure className="flex flex-col">
      <div
        ref={stage}
        role="group"
        tabIndex={status === "ready" ? 0 : undefined}
        aria-label="3D model of the Chopstick Ring. Use the arrow keys to turn it."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        onKeyDown={onKeyDown}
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

      <figcaption className="relative flex items-center justify-between gap-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          My{" "}
          <Link
            href="/projects/chopstick-ring"
            className="focus-ring rounded-sm font-medium text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary"
          >
            Chopstick Ring
          </Link>
          , modeled from its CAD drawings.
          {status === "ready" && " Drag to turn it."}
        </p>
        {status === "ready" && (
          <button
            type="button"
            onClick={toggle}
            className="focus-ring h-11 min-w-24 shrink-0 rounded-full border border-border px-5 text-sm font-medium transition-[background-color,transform] duration-[var(--motion-fast)] ease-[var(--ease-out)] hover:bg-card active:scale-[0.97]"
          >
            {open ? "Fold it" : "Open it"}
          </button>
        )}
      </figcaption>
    </figure>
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
