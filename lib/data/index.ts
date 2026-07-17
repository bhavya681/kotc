import {
  divisions as seedDivisions,
  fighters as seedFighters,
  events as seedEvents,
  rankings as seedRankings,
  articles as seedArticles,
  mediaAssets as seedMedia,
  products as seedProducts,
  partners as seedPartners,
  hallOfFame as seedHOF,
  championships as seedChampionships,
  getFighterBySlug as seedGetFighter,
  getDivisionBySlug as seedGetDivision,
  getEventBySlug as seedGetEvent,
  getArticleBySlug as seedGetArticle,
  getProductBySlug as seedGetProduct,
  getRankingsByDivision as seedGetRankings,
  getUpcomingEvents as seedGetUpcoming,
  getPastEvents as seedGetPast,
  getChampions as seedGetChampions,
  getFightersByDivision as seedGetFightersByDivision,
  getMediaByType as seedGetMediaByType,
  getProductsByCategory as seedGetProductsByCategory,
} from "@/data/seed";

export async function getDivisions() {
  return seedDivisions;
}

export async function getDivision(slug: string) {
  return seedGetDivision(slug);
}

export async function getFighters() {
  return seedFighters;
}

export async function getFighter(slug: string) {
  return seedGetFighter(slug);
}

export async function getFightersForDivision(slug: string) {
  return seedGetFightersByDivision(slug);
}

export async function getChampions() {
  return seedGetChampions();
}

export async function getEvents() {
  return seedEvents;
}

export async function getEvent(slug: string) {
  return seedGetEvent(slug);
}

export async function getUpcomingEvent() {
  const upcoming = seedGetUpcoming();
  return upcoming[0] ?? null;
}

export async function getUpcomingEvents() {
  return seedGetUpcoming();
}

export async function getPastEvents() {
  return seedGetPast();
}

export async function getRankings(divisionSlug?: string) {
  if (divisionSlug) return seedGetRankings(divisionSlug);
  return seedRankings;
}

export async function getArticles() {
  return seedArticles;
}

export async function getArticle(slug: string) {
  return seedGetArticle(slug);
}

export async function getMedia(type?: "VIDEO" | "HIGHLIGHT" | "IMAGE") {
  if (type) return seedGetMediaByType(type);
  return seedMedia;
}

export async function getProducts(category?: string) {
  if (category) return seedGetProductsByCategory(category as Parameters<typeof seedGetProductsByCategory>[0]);
  return seedProducts;
}

export async function getProduct(slug: string) {
  return seedGetProduct(slug);
}

export async function getPartners() {
  return seedPartners;
}

export async function getHallOfFame() {
  return seedHOF;
}

export async function getChampionships() {
  return seedChampionships;
}
