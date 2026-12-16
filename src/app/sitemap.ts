import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl.replace(/\/$/, "");
  const paths: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/courses/o-level-islamiyat-2058", priority: 0.9 },
    { path: "/fees", priority: 0.9 },
    { path: "/results", priority: 0.8 },
    { path: "/about", priority: 0.8 },
    { path: "/past-papers", priority: 0.7 },
    { path: "/library", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
    { path: "/faq", priority: 0.6 },
    { path: "/philosophy", priority: 0.5 },
    { path: "/syllabus-map", priority: 0.5 },
    { path: "/expertise", priority: 0.4 },
    { path: "/portal", priority: 0.4 },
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
