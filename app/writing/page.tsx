import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Atmosphere from "@/components/Atmosphere";
import { sharedOpenGraph, sharedTwitter } from "../../lib/seo";
import { formatDate, visibleArticles } from "../../lib/writing";

const description = "Articles by Hector Virrey on building software: what broke, what the evidence showed, and how the fix was checked.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/writing", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: { ...sharedOpenGraph, title: "Writing | Hector Virrey", description, url: "/writing" },
  twitter: { ...sharedTwitter, title: "Writing | Hector Virrey", description },
};

export default function WritingPage() {
  const articles = visibleArticles();
  if (articles.length === 0) notFound();

  return (
    <div className="writing-page">
      <Atmosphere mode="writing" />
      <section className="writing-intro content-width" aria-labelledby="writing-title">
        <p className="eyebrow">WRITING</p>
        <h1 id="writing-title">What broke, and how I know it&apos;s fixed.</h1>
      </section>
      <ul className="writing-list content-width">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={`/writing/${article.slug}`} className="writing-item">
              <Image src={article.cover} alt="" width={1200} height={630} sizes="(max-width: 700px) 92vw, 26rem" />
              <div>
                <p className="eyebrow">{article.category}</p>
                <h2>{article.title}</h2>
                <p>{article.subtitle}</p>
                <p className="writing-meta">
                  {article.status === "draft" ? "Draft" : formatDate(article.date)} · {article.readingMinutes} min read
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
