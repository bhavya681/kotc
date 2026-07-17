import type { Metadata } from "next";
import { getMedia } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Highlights", "Best moments from the circle.", "/highlights");

export default async function HighlightsPage() {
  const highlights = await getMedia("HIGHLIGHT");

  return (
    <>
      <PageHero title="Highlights" subtitle="The best moments from the circle." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.id} className="border border-border bg-surface">
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-red/10 to-background">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40">
                    <span className="ml-1 text-gold">▶</span>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="font-display text-lg tracking-wider text-foreground">{h.title}</h2>
                  <p className="mt-2 text-xs text-muted-foreground">{formatDate(h.publishedAt)} · {h.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
