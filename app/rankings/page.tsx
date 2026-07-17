import type { Metadata } from "next";
import { getDivisions, getRankings } from "@/lib/data";
import { RankingsClient } from "@/components/rankings/rankings-client";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Rankings", "Official KOTC division rankings.", "/rankings");

export default async function RankingsPage() {
  const divisions = await getDivisions();
  const rankingsByDivision: Record<string, Awaited<ReturnType<typeof getRankings>>> = {};

  for (const d of divisions) {
    rankingsByDivision[d.slug] = await getRankings(d.slug);
  }

  return <RankingsClient divisions={divisions} rankingsByDivision={rankingsByDivision} />;
}
