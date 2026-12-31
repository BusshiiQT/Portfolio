import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Atmosphere from "@/components/Atmosphere";
import { sharedOpenGraph, sharedTwitter, siteUrl } from "../../../lib/seo";
import { findArticle, formatDate, visibleArticles } from "../../../lib/writing";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) return {};
  const url = `/writing/${article.slug}`;
  const images = [{ url: article.cover, width: 1200, height: 630, alt: article.coverAlt }];
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: { ...sharedOpenGraph, type: "article", title: article.title, description: article.description, url, images, publishedTime: article.date, modifiedTime: article.updated ?? article.date, authors: ["Hector Virrey"], tags: article.tags },
    twitter: { ...sharedTwitter, title: article.title, description: article.description, images },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  const { default: Content } = await article.load();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: `${siteUrl}${article.cover}`,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    author: { "@id": `${siteUrl}/#person` },
    mainEntityOfPage: `${siteUrl}/writing/${article.slug}`,
  };

  return (
    <article className="article content-width">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Atmosphere mode="writing" />
      <header className="article-header">
        <p className="eyebrow">{article.category}</p>
        <h1>{article.title}</h1>
        <p className="article-subtitle">{article.subtitle}</p>
        <p className="writing-meta">
          Hector Virrey · {article.status === "draft" ? "Draft" : <time dateTime={article.date}>{formatDate(article.date)}</time>} · {article.readingMinutes} min read
        </p>
        <span className="tape-strip" aria-hidden="true" />
      </header>
      <div className="article-body">
        <Content />
      </div>
      <footer className="article-footer">
        <p className="writing-meta">{article.tags.join(" · ")}</p>
        <Link href="/writing" className="text-link">ALL WRITING <span aria-hidden="true">↗</span></Link>
      </footer>
    </article>
  );
}
