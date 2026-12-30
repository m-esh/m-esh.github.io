"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";

import { cn } from "@/lib/utils";

export type Drawing = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

export function Lightbox({
  item,
  zoomHint,
  onClose,
  onPrev,
  onNext,
}: {
  item: Drawing;
  zoomHint: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [zoomed, setZoomed] = React.useState(false);
  const [origin, setOrigin] = React.useState("50% 50%");

  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!zoomed) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setOrigin(`${x}% ${y}%`);
    }
    setZoomed((z) => !z);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex flex-col bg-background"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-6 py-4 sm:px-8">
          <span className="text-sm font-semibold tracking-tight">{item.title}</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close"
          autoFocus
          className="focus-ring inline-flex size-11 items-center justify-center rounded-full border border-border/60 bg-card text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-6 sm:px-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous drawing"
          className="focus-ring absolute left-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-card text-muted-foreground transition-colors hover:text-foreground sm:left-4"
        >
          <ChevronLeft className="size-5" />
        </button>

        <div className="relative max-h-full max-w-full overflow-hidden rounded-xl border border-border/60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.alt}
            onClick={handleImageClick}
            style={{ transformOrigin: origin }}
            className={cn(
              "max-h-[65vh] w-auto select-none object-contain transition-transform duration-200 ease-[var(--ease-out)] sm:max-h-[70vh]",
              zoomed ? "scale-[2.2] cursor-zoom-out" : "scale-100 cursor-zoom-in"
            )}
          />
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next drawing"
          className="focus-ring absolute right-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border/60 bg-card text-muted-foreground transition-colors hover:text-foreground sm:right-4"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>

      <div
        className="mx-auto flex max-w-2xl flex-col items-center gap-1.5 px-6 pb-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
          <Search className="size-3" /> {zoomHint}
        </span>
      </div>
    </motion.div>
  );
}
