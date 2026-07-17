import type { Metadata } from "next";
import Link from "next/link";
import { getArticles } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("News", "Latest news from King of the Circle.", "/news");

export default async function NewsPage() {
  const articles = await getArticles();

  return (
    <>
      <PageHero title="News" subtitle="The latest from King of the Circle." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link key={article.id} href={`/news/${article.slug}`} className="group border border-border bg-surface p-6 hover:border-gold/30">
                <Badge variant="secondary" className="mb-4">{article.category}</Badge>
                <h2 className="font-display text-xl tracking-wider group-hover:text-gold">{article.title}</h2>
                <p className="mt-3 text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
                <p className="mt-4 text-xs text-muted-foreground">{formatDate(article.publishedAt)} · {article.author}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
