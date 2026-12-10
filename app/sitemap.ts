import type { MetadataRoute } from "next";
import { site, works } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...works.map((w) => ({ url: `${site.url}/works/${w.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
