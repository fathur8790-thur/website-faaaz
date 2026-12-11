import type { MetadataRoute } from "next";
import { DESTINATIONS } from "@/data/destinations";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : SITE_CONFIG.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/destinasi`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/paket`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/tentang`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/daftar`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/kontak`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/privasi`, changeFrequency: "yearly", priority: 0.4 },
  ];

  const destinationRoutes: MetadataRoute.Sitemap = DESTINATIONS.map((dest) => ({
    url: `${base}/destinasi/${dest.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...destinationRoutes];
}
