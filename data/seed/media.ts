import type { MediaAsset } from "@/types";

export const mediaAssets: MediaAsset[] = [
  { id: "media-1", slug: "riner-circle-out-finish", title: "Teddy Riner Forces Circle Out — KOTC 0", type: "HIGHLIGHT", thumbnailUrl: null, duration: "1:24", publishedAt: "2026-03-23T10:00:00Z", category: "Highlights" },
  { id: "media-2", slug: "kotc-rules-explainer", title: "KOTC Rules: Own the Circle", type: "VIDEO", thumbnailUrl: null, duration: "3:45", publishedAt: "2026-02-01T10:00:00Z", category: "Official" },
  { id: "media-3", slug: "poirier-training-camp", title: "Dustin Poirier KOTC 1 Training Camp", type: "VIDEO", thumbnailUrl: null, duration: "5:12", publishedAt: "2026-06-15T10:00:00Z", category: "Training" },
  { id: "media-4", slug: "shevchenko-weili-faceoff", title: "Shevchenko vs Zhang Weili Face Off", type: "HIGHLIGHT", thumbnailUrl: null, duration: "0:48", publishedAt: "2026-06-20T10:00:00Z", category: "Highlights" },
  { id: "media-5", slug: "arena-walkthrough", title: "Inside the KOTC Arena", type: "VIDEO", thumbnailUrl: null, duration: "4:30", publishedAt: "2026-04-10T10:00:00Z", category: "Venue" },
  { id: "media-6", slug: "ferguson-diaz-staredown", title: "Ferguson vs Diaz Intense Staredown", type: "HIGHLIGHT", thumbnailUrl: null, duration: "1:02", publishedAt: "2026-06-25T10:00:00Z", category: "Highlights" },
  { id: "media-7", slug: "kotc-belt-reveal", title: "KOTC Championship Belt Reveal", type: "VIDEO", thumbnailUrl: null, duration: "2:15", publishedAt: "2026-01-20T10:00:00Z", category: "Official" },
  { id: "media-8", slug: "arena-aerial", title: "KOTC Arena Aerial View", type: "IMAGE", thumbnailUrl: null, duration: null, publishedAt: "2026-04-05T10:00:00Z", category: "Gallery" },
  { id: "media-9", slug: "circle-boundary-closeup", title: "The Circle Boundary Up Close", type: "IMAGE", thumbnailUrl: null, duration: null, publishedAt: "2026-04-05T10:00:00Z", category: "Gallery" },
  { id: "media-10", slug: "champions-photoshoot", title: "KOTC Champions Photoshoot", type: "IMAGE", thumbnailUrl: null, duration: null, publishedAt: "2026-05-01T10:00:00Z", category: "Gallery" },
  { id: "media-11", slug: "sehrawat-highlight-reel", title: "Aman Sehrawat Highlight Reel", type: "HIGHLIGHT", thumbnailUrl: null, duration: "2:30", publishedAt: "2026-05-25T10:00:00Z", category: "Highlights" },
  { id: "media-12", slug: "kotc-1-promo", title: "KOTC 1: Crown the King — Official Promo", type: "VIDEO", thumbnailUrl: null, duration: "1:30", publishedAt: "2026-06-01T10:00:00Z", category: "Official" },
];

export function getMediaByType(type: MediaAsset["type"]): MediaAsset[] {
  return mediaAssets.filter((m) => m.type === type);
}
