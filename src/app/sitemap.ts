import type { MetadataRoute } from "next";
import { getAllGuides } from "@/lib/guides";
import { site } from "@/lib/site";

/* Guide entries are generated from content/guides, not hand-listed -- a hardcoded array
   silently goes stale the first time someone publishes without editing this file.
   getAllGuides() returns published guides only, so drafts never reach the sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/ar`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/portfolio`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/ar/portfolio`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/services`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/ar/services`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/architecture`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/lab`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/astra`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/games`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/guides`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/moataz-portfolio`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const guideRoutes: MetadataRoute.Sitemap = getAllGuides().map((guide) => ({
    url: `${site.url}/guides/${guide.slug}`,
    lastModified: guide.updatedAt ? new Date(guide.updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...guideRoutes];
}
