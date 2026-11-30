import type { MetadataRoute } from "next";
import { sitePilotPath } from "@/data/sitepilot";
import { siteUrl } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, { url: `${siteUrl}/about` }, { url: `${siteUrl}${sitePilotPath}` }];
}
