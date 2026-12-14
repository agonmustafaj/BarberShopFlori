import type { MetadataRoute } from "next";
import { siteVideos } from "@/lib/videos";

const siteUrl = "https://barber-shop-flori.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-12-14"),
      changeFrequency: "weekly",
      priority: 1,
      videos: siteVideos.map((video) => ({
        title: video.name,
        thumbnail_loc: `${siteUrl}${video.thumbnailUrl}`,
        description: video.description,
        content_loc: `${siteUrl}${video.contentUrl}`,
        duration: video.durationSeconds,
        publication_date: video.uploadDate,
        family_friendly: "yes",
      })),
    },
  ];
}
