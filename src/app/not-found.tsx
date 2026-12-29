import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = { title: "Page not found" };

// Exported as 404.html, which GitHub Pages serves for any unknown address.
export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-1 flex-col justify-center gap-5 px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        There&apos;s nothing here
      </h1>
      <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
        The link is wrong, or I moved the page.
      </p>
      <Link
        href="/#projects"
        className="focus-ring mt-3 inline-flex h-12 items-center gap-2 self-start rounded-full bg-primary px-7 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <ArrowLeft aria-hidden className="size-4" /> See my projects
      </Link>
    </main>
  );
}
