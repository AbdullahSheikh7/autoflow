import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/marketing";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard",
        "/workflows",
        "/billing",
        "/connections",
        "/settings",
        "/logs",
        "/templates",
        "/api/",
      ],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
