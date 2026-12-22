"use client";

import type { PointerEvent } from "react";

import { cn } from "@/lib/utils";

// Fully lit by default, so nothing is ever hidden. With a mouse, hovering
// turns the room dark and the cursor becomes the beam; touch and
// reduced-motion visitors keep the plain picture. Styles in globals.css.
export function FlashlightImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const aim = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--beam-x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--beam-y", `${e.clientY - box.top}px`);
  };

  return (
    <div onPointerEnter={aim} onPointerMove={aim} className={cn("flashlight relative overflow-hidden", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="flashlight-room size-full object-cover" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden className="flashlight-beam absolute inset-0 size-full object-cover" />
    </div>
  );
}
