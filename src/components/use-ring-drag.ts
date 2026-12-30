"use client";

import * as React from "react";

import type { RingScene } from "@/components/ring-scene";

const RADIANS_PER_PIXEL = 0.009;
const TAP_DISTANCE = 8;
const KEY_TURN = Math.PI / 12;

type Drag = { x: number; y: number; moved: number; time: number; vx: number; vy: number };

export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Drag, flick and arrow-key turning for a ring model. A press that doesn't move is a tap. */
export function useRingDrag(
  ring: React.RefObject<RingScene | null>,
  onTap: (e: React.PointerEvent) => void
) {
  const drag = React.useRef<Drag | null>(null);

  return {
    onPointerDown(e: React.PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      // Touch isn't captured: vertical swipes still belong to the page.
      if (e.pointerType === "mouse") e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { x: e.clientX, y: e.clientY, moved: 0, time: e.timeStamp, vx: 0, vy: 0 };
      ring.current?.turn(0, 0);
    },

    onPointerMove(e: React.PointerEvent) {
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
    },

    onPointerUp(e: React.PointerEvent) {
      const d = drag.current;
      drag.current = null;
      if (!d) return;
      if (d.moved < TAP_DISTANCE) return onTap(e);
      // A pause before letting go means "leave it there", not a flick.
      if (e.timeStamp - d.time > 80 || reducedMotion()) return;
      ring.current?.coast(d.vx * RADIANS_PER_PIXEL, d.vy * RADIANS_PER_PIXEL);
    },

    onPointerCancel() {
      drag.current = null;
    },

    onKeyDown(e: React.KeyboardEvent) {
      const turn = {
        ArrowLeft: [-KEY_TURN, 0],
        ArrowRight: [KEY_TURN, 0],
        ArrowUp: [0, -KEY_TURN],
        ArrowDown: [0, KEY_TURN],
      }[e.key];
      if (!turn) return;
      e.preventDefault();
      ring.current?.turn(turn[0], turn[1]);
    },
  };
}
