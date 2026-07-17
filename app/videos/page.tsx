import type { Metadata } from "next";
import { getMedia } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Videos", "Official KOTC video content.", "/videos");

export default async function VideosPage() {
  const videos = await getMedia("VIDEO");

  return (
    <>
      <PageHero title="Videos" subtitle="Official content, training camps, and promos." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <div key={v.id} className="border border-border bg-surface">
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-gold/5 to-background">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40">
                    <span className="ml-1 text-gold">▶</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{v.category}</p>
                  <h2 className="mt-1 font-display text-lg tracking-wider text-foreground">{v.title}</h2>
                  <p className="mt-2 text-xs text-muted-foreground">{formatDate(v.publishedAt)} · {v.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
