import type { MetadataRoute } from "next";

const siteUrl = "https://barber-shop-flori.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
