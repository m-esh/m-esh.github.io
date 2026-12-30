"use client";

import * as React from "react";
import { AnimatePresence } from "framer-motion";

import type { RingPart, RingScene } from "@/components/ring-scene";
import { reducedMotion, useRingDrag } from "@/components/use-ring-drag";
import { cn } from "@/lib/utils";
import { Lightbox, type Drawing } from "./drawing-lightbox";

/** `id` is the part's name in the 3D model, or null for the full assembly. */
export type Part = { id: RingPart | null; name: string; blurb: string; drawing: Drawing };

// The ring taken apart. Every part opens its CAD sheet, either from the model
// or from the list under it, which also covers keyboards and no WebGL.
export function PartsModel({ parts }: { parts: Part[] }) {
  const stage = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const ring = React.useRef<RingScene | null>(null);
  const opener = React.useRef<HTMLElement | null>(null);
  const [status, setStatus] = React.useState<"loading" | "ready" | "failed">("loading");
  const [apart, setApart] = React.useState(true);
  const [active, setActive] = React.useState<RingPart | null>(null);
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  // Load the model when the section is close, then take it apart in view.
  React.useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let gone = false;
    let started = false;

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.5 || !ring.current) return;
        seen.disconnect();
        ring.current.setApart(true, reducedMotion());
      },
      { threshold: 0.5 }
    );
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        near.disconnect();
        import("@/components/ring-scene")
          .then(({ createRingScene }) =>
            gone || !canvas.current
              ? null
              : createRingScene(canvas.current, { pose: [0.42, 0.55, -0.55], fit: true })
          )
          .then((scene) => {
            if (!scene) return;
            if (gone) return scene.dispose();
            ring.current = scene;
            scene.setOpen(true, true);
            setStatus("ready");
            seen.observe(el);
          })
          .catch(() => {
            if (!gone) setStatus("failed");
          });
      },
      { rootMargin: "600px" }
    );
    near.observe(el);

    return () => {
      gone = true;
      near.disconnect();
      seen.disconnect();
      ring.current?.dispose();
      ring.current = null;
    };
  }, []);

  React.useEffect(() => {
    ring.current?.highlight(active);
  }, [active]);

  const show = (index: number) => {
    opener.current = document.activeElement as HTMLElement | null;
    setActive(null);
    setOpenIndex(index);
  };
  const close = React.useCallback(() => {
    setOpenIndex(null);
    opener.current?.focus({ preventScroll: true });
  }, []);
  const step = React.useCallback(
    (by: number) => setOpenIndex((i) => (i === null ? i : (i + by + parts.length) % parts.length)),
    [parts.length]
  );

  const isOpen = openIndex !== null;
  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, close, step]);

  const drag = useRingDrag(ring, (e) => {
    const hit = ring.current?.partAt(e.clientX, e.clientY);
    if (hit) show(parts.findIndex((part) => part.id === hit));
  });

  return (
    <div>
      <div
        ref={stage}
        role="group"
        tabIndex={status === "ready" ? 0 : undefined}
        aria-label="3D model of the Chopstick Ring in parts. Use the arrow keys to turn it."
        {...drag}
        onPointerMove={(e) => {
          drag.onPointerMove(e);
          if (e.pointerType === "mouse" && !e.buttons)
            setActive(ring.current?.partAt(e.clientX, e.clientY) ?? null);
        }}
        onPointerLeave={() => setActive(null)}
        className={cn(
          "focus-ring relative h-60 touch-pan-y select-none rounded-xl sm:h-[26rem]",
          active ? "cursor-pointer" : "cursor-grab active:cursor-grabbing"
        )}
      >
        <canvas
          ref={canvas}
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 size-full transition-opacity duration-[var(--motion-base)]",
            status !== "ready" && "opacity-0"
          )}
        />
        {status === "failed" && <Still />}
        <noscript>
          <Still />
        </noscript>
      </div>

      {/* Fixed height so nothing shifts when the button arrives. */}
      <div className="mt-2 flex h-11 justify-center">
        {status === "ready" && (
          <button
            type="button"
            onClick={() => {
              ring.current?.setApart(!apart, reducedMotion());
              setApart(!apart);
            }}
            className="focus-ring h-11 rounded-full border border-border px-5 text-sm font-medium transition-[background-color,transform] duration-[var(--motion-fast)] ease-[var(--ease-out)] hover:bg-card active:scale-[0.97]"
          >
            {apart ? "Put it together" : "Take it apart"}
          </button>
        )}
      </div>

      <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {parts.map((part, i) => (
          <li key={part.name} className="border-t border-border/40">
            {/* A real link, so the drawing still opens without JS. */}
            <a
              href={part.drawing.src}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                show(i);
              }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(part.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(part.id)}
              onBlur={() => setActive(null)}
              className="focus-ring flex h-full flex-col gap-1.5 rounded-lg py-5"
            >
              <span
                className={cn(
                  "font-display text-lg font-semibold tracking-tight underline decoration-2 underline-offset-4 transition-colors duration-[var(--motion-fast)]",
                  active && active === part.id
                    ? "text-primary decoration-primary"
                    : "decoration-border hover:text-primary hover:decoration-primary"
                )}
              >
                {part.name}
              </span>
              <span className="leading-relaxed text-muted-foreground">{part.blurb}</span>
            </a>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            key="drawing"
            item={parts[openIndex].drawing}
            zoomHint="Tap the drawing to zoom in"
            onClose={close}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Shown when WebGL or JavaScript isn't available.
function Still() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/projects/chopstick-ring/cad-render.jpg"
      alt="CAD render of the Chopstick Ring, assembled"
      className="absolute inset-0 size-full rounded-xl object-contain"
    />
  );
}
