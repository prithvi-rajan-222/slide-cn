import type { MetadataRoute } from "next";
import { source } from "@/lib/source";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const docsPages = source.getPages().map((page) => ({
    url: `${SITE_URL}${page.url}`,
    lastModified: new Date(),
    priority: 0.7 as const,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      priority: 1.0,
    },
    ...["", "/presentations-as-code", "/pitch-deck", "/tech-talk", "/slide-cn-introduction"].map((path) => ({
      url: `${SITE_URL}/demos${path}`,
      lastModified: new Date(),
      priority: 0.8 as const,
    })),
    ...docsPages,
  ];
}
