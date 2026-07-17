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
      <PageHero
        title="Roster"
        subtitle="Elite athletes from MMA, wrestling, judo, BJJ, sambo, and kabaddi — forged for the circle."
      />
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {divisions.map((division) => {
            const divisionFighters = fighters.filter((f) => f.divisionId === division.id);
            if (divisionFighters.length === 0) return null;
            return (
              <div key={division.id} className="mb-20">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{division.emoji}</span>
                    <div>
                      <h2 className="font-display text-3xl tracking-[0.15em] text-foreground md:text-4xl">
                        {division.name}
                      </h2>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                        {divisionFighters.length} athletes
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/divisions/${division.slug}`}
                    className="text-[11px] uppercase tracking-[0.25em] text-gold hover:underline"
                    style={{ color: division.accentColor }}
                  >
                    Division Hub →
                  </Link>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {divisionFighters.map((f) => (
                    <Link
                      key={f.id}
                      href={`/roster/${f.slug}`}
                      className="panel panel-shine group overflow-hidden"
                    >
                      <div className="img-zoom">
                        <FighterPlaceholder name={f.name} accentColor={division.accentColor} />
                      </div>
                      <div className="p-5">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          {f.isChampion && <Badge variant="champion">Champion</Badge>}
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            {f.nationality}
                          </span>
                        </div>
                        <h3 className="display-card font-display transition-colors group-hover:text-gold">
                          {f.name}
                        </h3>
                        {f.nickname && (
                          <p className="mt-1 text-xs italic text-gold/70">&quot;{f.nickname}&quot;</p>
                        )}
                        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                          <p className="font-display text-lg tracking-wider text-foreground">
                            {formatRecord(f.wins, f.losses, f.draws)}
                          </p>
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            {f.style.split("/")[0].trim()}
                          </p>
                        </div>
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
