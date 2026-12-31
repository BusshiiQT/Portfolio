import { articles, type Article } from "../content/writing";

export function publishedArticles(): Article[] {
  return articles.filter((article) => article.status === "published");
}

/** Everything in local development, published articles everywhere else. */
export function visibleArticles(): Article[] {
  return process.env.NODE_ENV === "development" ? articles : publishedArticles();
}

export function findArticle(slug: string): Article | undefined {
  return visibleArticles().find((article) => article.slug === slug);
}

/** Dates are plain calendar days, so format them in UTC to keep the day fixed. */
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
