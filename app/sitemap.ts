import type { MetadataRoute } from "next";
import { sitePilotPath } from "@/data/sitepilot";
import { siteUrl } from "../lib/seo";
import { publishedArticles } from "../lib/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = publishedArticles();
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/about` },
    { url: `${siteUrl}${sitePilotPath}` },
    ...(articles.length > 0 ? [{ url: `${siteUrl}/writing` }] : []),
    ...articles.map((article) => ({ url: `${siteUrl}/writing/${article.slug}`, lastModified: article.updated ?? article.date })),
  ];
}
