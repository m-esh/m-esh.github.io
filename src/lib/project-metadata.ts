import type { Metadata } from "next";

import { profile } from "@/data/profile";

/**
 * Metadata for one case study. Next replaces `alternates` and `openGraph`
 * whole rather than merging them, so a page that leaves them out inherits the
 * homepage's: its canonical would point at "/" and its link preview would show
 * the site card. The preview image lives at public/og/<slug>.jpg (1200x630).
 */
export function projectMetadata({
  slug,
  title,
  description,
}: {
  slug: string;
  title: string;
  description: string;
}): Metadata {
  const url = `/projects/${slug}`;
  const image = { url: `/og/${slug}.jpg`, width: 1200, height: 630, alt: title };
  const fullTitle = `${title} · ${profile.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: profile.name,
      locale: "en_CA",
      type: "article",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
