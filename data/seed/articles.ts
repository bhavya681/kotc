import type { Article } from "@/types";

export const articles: Article[] = [
  {
    id: "article-1",
    slug: "kotc-officially-launches-global-combat-sport",
    title: "KOTC Officially Launches as a New Global Combat Sport",
    excerpt: "King of the Circle unveils its revolutionary rules, circular arena, and inaugural roster of elite athletes from across combat disciplines.",
    content: "King of the Circle has officially launched as a new global combat sport, introducing a revolutionary format where the sole objective is controlling the arena. Force your opponent completely outside the competition circle to win the round. No judges. No decisions. No ground fighting. The circle is the championship.",
    category: "Announcement",
    publishedAt: "2026-01-15T10:00:00Z",
    imageUrl: null,
    author: "KOTC Editorial",
  },
  {
    id: "article-2",
    slug: "teddy-riner-crowned-inaugural-king-division-champion",
    title: "Teddy Riner Crowned Inaugural King Division Champion",
    excerpt: "The legendary French judoka dominated at KOTC 0, forcing Lukáš Krpálek outside the circle in Round 2 to claim the first King Division belt.",
    content: "In a historic moment for combat sports, Teddy Riner became the first-ever King Division champion at KOTC 0: Proving Ground. The French judo legend showcased why he is considered the greatest heavyweight grappler of all time, using a devastating osoto gari to send Krpálek beyond the white boundary.",
    category: "Fight Results",
    publishedAt: "2026-03-23T08:00:00Z",
    imageUrl: null,
    author: "KOTC Editorial",
  },
  {
    id: "article-3",
    slug: "kotc-1-fight-card-announced",
    title: "KOTC 1: Crown the King — Full Fight Card Announced",
    excerpt: "The inaugural PPV features Teddy Riner vs Anatoly Malykhin in the main event, plus Poirier vs Oliveira and Shevchenko vs Zhang Weili.",
    content: "KOTC has announced the complete fight card for KOTC 1: Crown the King, the organization's first pay-per-view event. Headlining the card is a King Division championship bout between reigning champion Teddy Riner and Russian sambo powerhouse Anatoly Malykhin.",
    category: "Events",
    publishedAt: "2026-06-01T12:00:00Z",
    imageUrl: null,
    author: "KOTC Editorial",
  },
  {
    id: "article-4",
    slug: "understanding-the-circle-kotc-rules-explained",
    title: "Understanding the Circle: KOTC Rules Explained",
    excerpt: "Everything you need to know about the world's newest combat sport — from push-out victories to ground resets.",
    content: "KOTC is not MMA. KOTC is not wrestling. KOTC is not judo. It is an entirely new combat sport built around one defining concept: control the circle. This comprehensive guide breaks down every rule, victory condition, and technique allowance.",
    category: "Rules",
    publishedAt: "2026-02-10T14:00:00Z",
    imageUrl: null,
    author: "KOTC Rules Committee",
  },
  {
    id: "article-5",
    slug: "aman-sehrawat-phantom-division-rise",
    title: "Aman Sehrawat's Meteoric Rise in the Phantom Division",
    excerpt: "The Indian wrestling prodigy has quickly established himself as the division's most dominant force.",
    content: "At just 22 years old, Aman Sehrawat has taken the Phantom Division by storm. His Olympic wrestling background translates seamlessly to the KOTC circle, where his relentless pressure and elite takedown defense make him nearly impossible to push out.",
    category: "Fighters",
    publishedAt: "2026-05-20T09:00:00Z",
    imageUrl: null,
    author: "KOTC Editorial",
  },
  {
    id: "article-6",
    slug: "kotc-arena-construction-complete",
    title: "KOTC Arena Construction Complete in Las Vegas",
    excerpt: "The state-of-the-art 360° circular venue features LED lighting, black matte flooring, and a gold championship boundary.",
    content: "Construction of the KOTC Arena in Las Vegas has been completed, marking a major milestone for the organization. The venue features a circular competition floor with black matte surface, large KOTC logo at center, white competition boundary, and gold championship outline.",
    category: "Venue",
    publishedAt: "2026-04-05T11:00:00Z",
    imageUrl: null,
    author: "KOTC Editorial",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
