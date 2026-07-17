import type { Metadata } from "next";
import Link from "next/link";
import { getChampionships } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Championships",
  "Every division has a unique belt, accent color, and identity.",
  "/championships"
);

export default async function ChampionshipsPage() {
  const championships = await getChampionships();

  return (
    <>
      <PageHero title="Championships" subtitle="Every division. Unique belt. Unique identity." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {championships.map((c) => (
              <div
                key={c.id}
                className="belt-3d border border-border bg-surface"
                style={{ borderTopColor: c.accentColor, borderTopWidth: 3 }}
              >
                <div className="flex aspect-square items-center justify-center bg-gradient-to-b from-surface to-background">
                  <div
                    className="flex h-24 w-40 items-center justify-center rounded-sm border-2"
                    style={{ borderColor: c.accentColor, background: `color-mix(in srgb, ${c.accentColor} 15%, #111)` }}
                  >
                    <span className="font-display text-2xl tracking-widest" style={{ color: c.accentColor }}>KOTC</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl tracking-widest text-foreground">{c.divisionName}</h3>
                  {c.championName ? (
                    <>
                      <Badge variant="champion" className="mt-3">Champion</Badge>
                      <Link href={`/roster/${c.championSlug}`} className="mt-2 block font-display text-lg tracking-wider text-gold hover:underline">
                        {c.championName}
                      </Link>
                      <p className="mt-2 text-xs text-muted-foreground">Reign {c.reign} · {c.defenses} defenses</p>
                    </>
                  ) : (
                    <p className="mt-3 text-sm text-muted-foreground">Vacant</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
