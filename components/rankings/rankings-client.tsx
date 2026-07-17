"use client";

import { useState } from "react";
import Link from "next/link";
import type { Division, RankingEntry } from "@/types";
import { PageHero } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown, Minus, Sparkles } from "lucide-react";

type RankingsClientProps = {
  divisions: Division[];
  rankingsByDivision: Record<string, RankingEntry[]>;
};

export function RankingsClient({ divisions, rankingsByDivision }: RankingsClientProps) {
  const [active, setActive] = useState(divisions[0]?.slug ?? "");
  const rankings = rankingsByDivision[active] ?? [];
  const division = divisions.find((d) => d.slug === active);

  return (
    <>
      <PageHero
        title="Rankings"
        subtitle="Top 15 per division. Champion pinned. No decisions — only results."
      />

      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 flex flex-wrap gap-2">
            {divisions.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => setActive(d.slug)}
                className={cn(
                  "border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-all",
                  active === d.slug
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-border text-muted-foreground hover:border-gold/40 hover:text-foreground"
                )}
              >
                {d.emoji} {d.name.replace(" Division", "")}
              </button>
            ))}
          </div>

          {division && (
            <div className="mb-8 flex items-center gap-3">
              <div className="h-1 w-12" style={{ background: division.accentColor }} />
              <h2 className="font-display text-2xl tracking-[0.15em] text-foreground md:text-3xl">
                {division.name}
              </h2>
            </div>
          )}

          <div className="overflow-hidden border border-border">
            <div className="hidden grid-cols-[4rem_2rem_1fr_repeat(3,5rem)] gap-4 border-b border-border bg-surface px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:grid">
              <span>Rank</span>
              <span />
              <span>Athlete</span>
              <span className="text-right">Win</span>
              <span className="text-right">KO</span>
              <span className="text-right">C-Out</span>
            </div>
            <div className="divide-y divide-border">
              {rankings.map((r, i) => (
                <div
                  key={r.id}
                  className={cn(
                    "grid grid-cols-[3rem_1.5rem_1fr] items-center gap-3 px-4 py-4 transition-colors hover:bg-surface/80 sm:grid-cols-[4rem_2rem_1fr_repeat(3,5rem)] sm:gap-4 sm:px-5",
                    r.isChampion && "bg-gold/5"
                  )}
                  style={{
                    animationDelay: `${i * 30}ms`,
                  }}
                >
                  <span className="font-display text-2xl text-gold sm:text-3xl">
                    {r.isChampion ? <Badge variant="champion">C</Badge> : String(r.rank).padStart(2, "0")}
                  </span>
                  <MovementIcon movement={r.movement} />
                  <Link
                    href={`/roster/${r.fighterSlug}`}
                    className="font-display text-lg tracking-[0.1em] hover:text-gold sm:text-xl"
                  >
                    {r.fighterName}
                  </Link>
                  <span className="hidden text-right font-display text-lg text-muted-foreground sm:block">
                    {r.winStreak}
                  </span>
                  <span className="hidden text-right font-display text-lg text-muted-foreground sm:block">
                    {r.koStreak}
                  </span>
                  <span className="hidden text-right font-display text-lg text-gold sm:block">
                    {r.circleOutStreak}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function MovementIcon({ movement }: { movement: RankingEntry["movement"] }) {
  if (movement === "up") return <ArrowUp className="h-4 w-4 text-emerald-500" aria-label="Moved up" />;
  if (movement === "down") return <ArrowDown className="h-4 w-4 text-red" aria-label="Moved down" />;
  if (movement === "new") return <Sparkles className="h-4 w-4 text-gold" aria-label="New entry" />;
  return <Minus className="h-4 w-4 text-muted-foreground" aria-label="No change" />;
}
