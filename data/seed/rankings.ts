import type { RankingEntry } from "@/types";
import { fighters } from "./fighters";
import { divisions } from "./divisions";

function generateRankings(divisionSlug: string, divisionId: string): RankingEntry[] {
  const divisionFighters = fighters.filter((f) => f.divisionSlug === divisionSlug);
  const champion = divisionFighters.find((f) => f.isChampion);
  const contenders = divisionFighters.filter((f) => !f.isChampion);

  const entries: RankingEntry[] = [];

  if (champion) {
    entries.push({
      id: `rank-${divisionSlug}-0`,
      divisionId,
      fighterId: champion.id,
      fighterSlug: champion.slug,
      fighterName: champion.name,
      rank: 0,
      isChampion: true,
      movement: "same",
      winStreak: 3 + Math.floor(Math.random() * 5),
      koStreak: Math.floor(Math.random() * 3),
      circleOutStreak: 2 + Math.floor(Math.random() * 4),
    });
  }

  contenders.slice(0, 15).forEach((fighter, i) => {
    const movements: RankingEntry["movement"][] = ["up", "down", "same", "new"];
    entries.push({
      id: `rank-${divisionSlug}-${i + 1}`,
      divisionId,
      fighterId: fighter.id,
      fighterSlug: fighter.slug,
      fighterName: fighter.name,
      rank: i + 1,
      isChampion: false,
      movement: movements[i % movements.length],
      winStreak: Math.floor(Math.random() * 6),
      koStreak: Math.floor(Math.random() * 3),
      circleOutStreak: Math.floor(Math.random() * 5),
    });
  });

  return entries;
}

export const rankings: RankingEntry[] = divisions.flatMap((d) =>
  generateRankings(d.slug, d.id)
);

export function getRankingsByDivision(divisionSlug: string): RankingEntry[] {
  return rankings.filter((r) => {
    const division = divisions.find((d) => d.slug === divisionSlug);
    return division && r.divisionId === division.id;
  });
}
