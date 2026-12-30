import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-23");

  return [
    {
      url: "https://hush.harishanbalagan.com/",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://hush.harishanbalagan.com/privacy",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
