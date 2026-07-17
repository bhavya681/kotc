import type { Metadata } from "next";
import Link from "next/link";
import { getHallOfFame } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Hall of Fame", "KOTC legends and greatest moments.", "/hall-of-fame");

export default async function HallOfFamePage() {
  const entries = await getHallOfFame();

  return (
    <>
      <PageHero title="Hall of Fame" subtitle="Legends. Greatest moments. Champions forever." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="space-y-8">
            {entries.map((entry) => (
              <div key={entry.id} className="border border-gold/30 bg-surface p-8">
                <p className="text-xs uppercase tracking-wider text-gold">Inducted {formatDate(entry.inductedAt)}</p>
                <h2 className="mt-2 font-display text-3xl tracking-widest text-foreground">{entry.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{entry.division} — {entry.achievement}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{entry.bio}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 border border-border bg-background p-8 text-center">
            <h3 className="font-display text-2xl tracking-widest text-foreground">Greatest Moments</h3>
            <p className="mt-4 text-sm text-muted-foreground">The champions timeline and records archive is expanding with each event.</p>
            <Link href="/highlights" className="mt-6 inline-block text-xs uppercase tracking-wider text-gold hover:underline">
              Watch Highlights →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
