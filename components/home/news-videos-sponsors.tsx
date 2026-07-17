import Link from "next/link";
import { getArticles, getMedia, getPartners } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export async function NewsSection() {
  const articles = (await getArticles()).slice(0, 3);
  return (
    <section className="section-space">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <SectionHeader title="Latest News" href="/news" />
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {articles.map((article) => (
            <StaggerItem key={article.id}>
              <Link
                href={`/news/${article.slug}`}
                className="panel panel-shine group block h-full p-6 md:p-8"
              >
                <Badge variant="secondary" className="mb-5">{article.category}</Badge>
                <h3 className="display-card font-display text-foreground transition-colors group-hover:text-gold">
                  {article.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {article.excerpt}
                </p>
                <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {formatDate(article.publishedAt)}
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export async function VideosSection() {
  const videos = (await getMedia("VIDEO")).slice(0, 4);
  return (
    <section className="section-space border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <SectionHeader title="Featured Videos" href="/videos" />
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video) => (
            <StaggerItem key={video.id}>
              <Link href="/videos" className="panel panel-shine group block overflow-hidden">
                <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-red/15 via-surface to-background">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 transition-transform duration-300 group-hover:scale-110">
                    <span className="ml-1 text-gold">▶</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-medium text-foreground transition-colors group-hover:text-gold line-clamp-2">
                    {video.title}
                  </h3>
                  {video.duration && (
                    <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                      {video.duration}
                    </p>
                  )}
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export async function SponsorsSection() {
  const partners = await getPartners();
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <p className="mb-10 text-center text-[11px] font-medium uppercase tracking-[0.4em] text-muted-foreground">
            Official Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
            {partners.map((p) => (
              <div key={p.id} className="text-center transition-opacity hover:opacity-100 opacity-60">
                <p className="font-display text-xl tracking-[0.2em] text-foreground md:text-2xl">{p.name}</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-muted-foreground">{p.tier}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
