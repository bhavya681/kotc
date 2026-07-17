import type { Metadata } from "next";
import { getMedia } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Gallery", "KOTC arena and event photography.", "/gallery");

export default async function GalleryPage() {
  const images = await getMedia("IMAGE");

  return (
    <>
      <PageHero title="Gallery" subtitle="The arena, the athletes, the moments." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((img) => (
              <div key={img.id} className="group relative aspect-[4/3] overflow-hidden border border-border bg-surface">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-surface to-red/5" />
                <div className="absolute inset-0 flex items-end p-5">
                  <div>
                    <p className="font-display text-lg tracking-wider text-foreground">{img.title}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(img.publishedAt)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
