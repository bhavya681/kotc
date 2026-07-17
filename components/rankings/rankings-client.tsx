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

  return (
    <>
      <PageHero title="Rankings" subtitle="Top 15 per division. Champion pinned. No decisions — only results." />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-2">
            {divisions.map((d) => (
              <button
                key={d.slug}
                type="button"
                onClick={() => setActive(d.slug)}
                className={cn(
                  "border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors",
                  active === d.slug
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-border text-muted-foreground hover:border-gold/30"
                )}
              >
                {d.emoji} {d.name.replace(" Division", "")}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {rankings.map((r) => (
              <div
                key={r.id}
                className={cn(
                  "flex items-center gap-4 border border-border px-4 py-3",
                  r.isChampion ? "bg-gold/5 border-gold/30" : "bg-background"
                )}
              >
                <span className="flex w-10 items-center justify-center font-display text-lg text-gold">
                  {r.isChampion ? <Badge variant="champion">C</Badge> : r.rank}
                </span>
                <MovementIcon movement={r.movement} />
                <Link href={`/roster/${r.fighterSlug}`} className="flex-1 font-medium hover:text-gold">
                  {r.fighterName}
                </Link>
                <div className="hidden gap-4 text-xs text-muted-foreground sm:flex">
                  <span>W: {r.winStreak}</span>
                  <span>KO: {r.koStreak}</span>
                  <span>CO: {r.circleOutStreak}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function MovementIcon({ movement }: { movement: RankingEntry["movement"] }) {
  if (movement === "up") return <ArrowUp className="h-4 w-4 text-green-500" aria-label="Moved up" />;
  if (movement === "down") return <ArrowDown className="h-4 w-4 text-red" aria-label="Moved down" />;
  if (movement === "new") return <Sparkles className="h-4 w-4 text-gold" aria-label="New entry" />;
  return <Minus className="h-4 w-4 text-muted-foreground" aria-label="No change" />;
}
