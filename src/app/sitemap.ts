import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl.replace(/\/$/, "");
  const paths: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/courses/o-level-islamiyat-2058", priority: 0.9 },
    { path: "/fees", priority: 0.9 },
    { path: "/book", priority: 0.9 },
    { path: "/how-he-teaches", priority: 0.8 },
    { path: "/results", priority: 0.8 },
    { path: "/online-classes", priority: 0.8 },
    { path: "/about", priority: 0.8 },
    { path: "/library", priority: 0.7 },
    { path: "/past-papers", priority: 0.7 },
    { path: "/faq", priority: 0.6 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];
  return paths.map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority,
  }));
}
