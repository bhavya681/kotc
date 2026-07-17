import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return pageMetadata("Article");
  return pageMetadata(article.title, article.excerpt, `/news/${slug}`);
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  return (
    <article className="py-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <Link href="/news" className="text-xs uppercase tracking-wider text-gold hover:underline">← Back to News</Link>
        <Badge variant="secondary" className="mt-6">{article.category}</Badge>
        <h1 className="mt-4 font-display text-4xl tracking-widest text-foreground md:text-5xl">{article.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">{formatDate(article.publishedAt)} · {article.author}</p>
        <div className="mt-10 space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>{article.content}</p>
          <p>{article.excerpt}</p>
        </div>
      </div>
    </article>
  );
}
