import type { ComponentType } from "react";

export type ArticleCategory =
  | "Building in Public"
  | "Engineering"
  | "Learning"
  | "Personal Journey"
  | "Entrepreneurship"
  | "Creative Technology"
  | "Industry Perspectives";

export type Article = {
  slug: string;
  title: string;
  subtitle: string;
  /** Search and link-preview text, about 140 to 155 characters. */
  description: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  updated?: string;
  category: ArticleCategory;
  tags: string[];
  readingMinutes: number;
  /** 1200 by 630 image under /public. */
  cover: string;
  coverAlt: string;
  /** Drafts are visible in local development only. */
  status: "draft" | "published";
  load: () => Promise<{ default: ComponentType }>;
};

/** Newest first. Each entry points at an MDX file in this folder. */
export const articles: Article[] = [];
