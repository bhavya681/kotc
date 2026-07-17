import type { Metadata } from "next";
import Link from "next/link";
import { getFighters, getDivisions } from "@/lib/data";
import { PageHero, FighterPlaceholder } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { formatRecord } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Roster", "Elite athletes from across combat disciplines.", "/roster");

export default async function RosterPage() {
  const fighters = await getFighters();
  const divisions = await getDivisions();

  return (
    <>
      <PageHero title="Roster" subtitle="Elite athletes from MMA, wrestling, judo, BJJ, sambo, and kabaddi." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {divisions.map((division) => {
            const divisionFighters = fighters.filter((f) => f.divisionId === division.id);
            if (divisionFighters.length === 0) return null;
            return (
              <div key={division.id} className="mb-16">
                <div className="mb-6 flex items-center gap-3">
                  <span className="text-2xl">{division.emoji}</span>
                  <h2 className="font-display text-2xl tracking-widest text-foreground">{division.name}</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {divisionFighters.map((f) => (
                    <Link key={f.id} href={`/roster/${f.slug}`} className="group border border-border bg-surface transition-colors hover:border-gold/30">
                      <FighterPlaceholder name={f.name} accentColor={division.accentColor} />
                      <div className="p-4">
                        {f.isChampion && <Badge variant="champion" className="mb-2">Champion</Badge>}
                        <h3 className="font-display text-lg tracking-wider group-hover:text-gold">{f.name}</h3>
                        {f.nickname && <p className="text-xs text-muted-foreground">&quot;{f.nickname}&quot;</p>}
                        <p className="mt-1 text-xs text-muted-foreground">{formatRecord(f.wins, f.losses, f.draws)} · {f.nationality}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
