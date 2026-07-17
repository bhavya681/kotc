import Link from "next/link";
import { getArticles, getMedia, getPartners } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";

export async function NewsSection() {
  const articles = (await getArticles()).slice(0, 3);
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader title="Latest News" href="/news" />
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.id} href={`/news/${article.slug}`} className="group border border-border bg-surface p-6 transition-colors hover:border-gold/30">
              <Badge variant="secondary" className="mb-4">{article.category}</Badge>
              <h3 className="font-display text-xl tracking-wider text-foreground group-hover:text-gold">{article.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">{article.excerpt}</p>
              <p className="mt-4 text-xs text-muted-foreground">{formatDate(article.publishedAt)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function VideosSection() {
  const videos = (await getMedia("VIDEO")).slice(0, 4);
  return (
    <section className="border-y border-border bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader title="Featured Videos" href="/videos" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video) => (
            <Link key={video.id} href="/videos" className="group border border-border bg-background">
              <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-red/10 to-background">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40">
                  <span className="ml-1 text-gold">▶</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium text-foreground group-hover:text-gold line-clamp-2">{video.title}</h3>
                {video.duration && <p className="mt-1 text-xs text-muted-foreground">{video.duration}</p>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function SponsorsSection() {
  const partners = await getPartners();
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">Official Partners</p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {partners.map((p) => (
            <div key={p.id} className="text-center">
              <p className="font-display text-lg tracking-widest text-muted-foreground/60">{p.name}</p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground/40">{p.tier}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
