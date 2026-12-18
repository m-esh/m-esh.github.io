import type { MetadataRoute } from "next";

import { projects, siteUrl } from "@/data/profile";

// Static export: this is emitted once at build time as /sitemap.xml.
export const dynamic = "force-static";

// Every case study the homepage links to, so a new project can't be left out.
const routes = [
  "",
  ...projects.flatMap((p) => (p.links ?? []).map((l) => l.href).filter((href) => href.startsWith("/"))),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
