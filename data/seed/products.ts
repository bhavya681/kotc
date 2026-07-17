import type { Product } from "@/types";

export const products: Product[] = [
  { id: "prod-1", slug: "kotc-championship-replica-belt", name: "KOTC Championship Replica Belt", description: "Official replica of the King of the Circle championship belt. Premium leather with gold-plated center plate.", price: 499.99, category: "BELTS", imageUrl: null, featured: true },
  { id: "prod-2", slug: "phantom-division-belt-replica", name: "Phantom Division Belt Replica", description: "Purple-accented replica belt for the Phantom Division.", price: 349.99, category: "BELTS", imageUrl: null, featured: false },
  { id: "prod-3", slug: "kotc-fight-kit-black", name: "KOTC Official Fight Kit — Black", description: "Competition-grade fight kit with KOTC branding. Moisture-wicking fabric.", price: 129.99, category: "FIGHT_KITS", imageUrl: null, featured: true },
  { id: "prod-4", slug: "kotc-fight-kit-red", name: "KOTC Official Fight Kit — Red", description: "Competition-grade fight kit in signature KOTC red.", price: 129.99, category: "FIGHT_KITS", imageUrl: null, featured: false },
  { id: "prod-5", slug: "one-circle-one-rule-hoodie", name: "\"One Circle. One Rule.\" Hoodie", description: "Premium heavyweight hoodie with embroidered KOTC tagline.", price: 89.99, category: "HOODIES", imageUrl: null, featured: true },
  { id: "prod-6", slug: "kotc-logo-hoodie-black", name: "KOTC Logo Hoodie — Black", description: "Classic black hoodie with gold KOTC logo.", price: 79.99, category: "HOODIES", imageUrl: null, featured: false },
  { id: "prod-7", slug: "kotc-training-gloves", name: "KOTC Training Gloves", description: "Professional-grade training gloves with KOTC branding.", price: 59.99, category: "GLOVES", imageUrl: null, featured: false },
  { id: "prod-8", slug: "kotc-snapback-cap", name: "KOTC Snapback Cap", description: "Structured snapback with embroidered KOTC logo.", price: 34.99, category: "CAPS", imageUrl: null, featured: false },
  { id: "prod-9", slug: "kotc-arena-tshirt", name: "KOTC Arena T-Shirt", description: "Premium cotton tee featuring the KOTC arena design.", price: 39.99, category: "APPAREL", imageUrl: null, featured: true },
  { id: "prod-10", slug: "own-the-circle-tshirt", name: "\"Own the Circle\" T-Shirt", description: "Bold statement tee with KOTC mantra.", price: 39.99, category: "APPAREL", imageUrl: null, featured: false },
  { id: "prod-11", slug: "kotc-poster-kotc-1", name: "KOTC 1: Crown the King Poster", description: "Official event poster, 24x36 inches.", price: 24.99, category: "COLLECTIBLES", imageUrl: null, featured: false },
  { id: "prod-12", slug: "kotc-lanyard", name: "KOTC Lanyard & Credential Holder", description: "Official KOTC lanyard with credential holder.", price: 14.99, category: "ACCESSORIES", imageUrl: null, featured: false },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}
