export type Gender = "MEN" | "WOMEN";

export type Division = {
  id: string;
  slug: string;
  name: string;
  emoji: string;
  gender: Gender;
  weightMin: number | null;
  weightMax: number | null;
  accentColor: string;
  description: string;
};

export type Fighter = {
  id: string;
  slug: string;
  name: string;
  nickname: string | null;
  nationality: string;
  countryCode: string;
  weight: number;
  height: string;
  reach: string;
  style: string;
  background: string;
  wins: number;
  losses: number;
  draws: number;
  divisionId: string;
  divisionSlug: string;
  isChampion: boolean;
  imageUrl: string | null;
  bio: string;
  achievements: string[];
  social: { platform: string; handle: string }[];
};

export type BoutResult = "WIN" | "LOSS" | "DRAW" | "NC" | null;

export type Bout = {
  id: string;
  eventId: string;
  fighterAId: string;
  fighterBId: string;
  fighterASlug: string;
  fighterBSlug: string;
  fighterAName: string;
  fighterBName: string;
  isMainEvent: boolean;
  isCoMain: boolean;
  cardOrder: number;
  weightClass: string;
  result: BoutResult;
  winnerId: string | null;
  method: string | null;
  round: number | null;
};

export type EventStatus = "UPCOMING" | "LIVE" | "COMPLETED";

export type Event = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  date: string;
  venue: string;
  city: string;
  country: string;
  isPPV: boolean;
  status: EventStatus;
  posterUrl: string | null;
  bouts: Bout[];
};

export type RankingEntry = {
  id: string;
  divisionId: string;
  fighterId: string;
  fighterSlug: string;
  fighterName: string;
  rank: number;
  isChampion: boolean;
  movement: "up" | "down" | "same" | "new";
  winStreak: number;
  koStreak: number;
  circleOutStreak: number;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  imageUrl: string | null;
  author: string;
};

export type MediaAsset = {
  id: string;
  slug: string;
  title: string;
  type: "VIDEO" | "HIGHLIGHT" | "IMAGE";
  thumbnailUrl: string | null;
  duration: string | null;
  publishedAt: string;
  category: string;
};

export type ProductCategory =
  | "BELTS"
  | "APPAREL"
  | "FIGHT_KITS"
  | "HOODIES"
  | "GLOVES"
  | "CAPS"
  | "ACCESSORIES"
  | "COLLECTIBLES";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  imageUrl: string | null;
  featured: boolean;
};

export type Partner = {
  id: string;
  name: string;
  logoUrl: string | null;
  tier: "TITLE" | "OFFICIAL" | "MEDIA";
};

export type HallOfFameEntry = {
  id: string;
  slug: string;
  name: string;
  inductedAt: string;
  division: string;
  achievement: string;
  bio: string;
};

export type Championship = {
  id: string;
  divisionId: string;
  divisionSlug: string;
  divisionName: string;
  accentColor: string;
  championId: string | null;
  championName: string | null;
  championSlug: string | null;
  reign: number;
  defenses: number;
};
