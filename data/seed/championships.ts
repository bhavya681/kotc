import type { Partner, HallOfFameEntry, Championship } from "@/types";
import { divisions } from "./divisions";
import { fighters } from "./fighters";

export const partners: Partner[] = [
  { id: "partner-1", name: "Apex Athletics", logoUrl: null, tier: "TITLE" },
  { id: "partner-2", name: "Circle Energy", logoUrl: null, tier: "TITLE" },
  { id: "partner-3", name: "Global Combat Network", logoUrl: null, tier: "OFFICIAL" },
  { id: "partner-4", name: "Elite Recovery", logoUrl: null, tier: "OFFICIAL" },
  { id: "partner-5", name: "Fight Science Labs", logoUrl: null, tier: "OFFICIAL" },
  { id: "partner-6", name: "Combat Sports Daily", logoUrl: null, tier: "MEDIA" },
];

export const hallOfFame: HallOfFameEntry[] = [
  {
    id: "hof-1",
    slug: "teddy-riner",
    name: "Teddy Riner",
    inductedAt: "2026-03-23T00:00:00Z",
    division: "King Division",
    achievement: "First King Division Champion",
    bio: "The inaugural King Division champion who proved that judo mastery translates to circle dominance.",
  },
];

export const championships: Championship[] = divisions.map((d) => {
  const champion = fighters.find((f) => f.divisionId === d.id && f.isChampion);
  return {
    id: `champ-${d.slug}`,
    divisionId: d.id,
    divisionSlug: d.slug,
    divisionName: d.name,
    accentColor: d.accentColor,
    championId: champion?.id ?? null,
    championName: champion?.name ?? null,
    championSlug: champion?.slug ?? null,
    reign: champion ? 1 : 0,
    defenses: champion ? 0 : 0,
  };
});
