import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/data";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { PageHero, ProductPlaceholder } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Store", "Official KOTC merchandise.", "/store");

const CATEGORIES = ["BELTS", "APPAREL", "FIGHT_KITS", "HOODIES", "GLOVES", "CAPS", "ACCESSORIES", "COLLECTIBLES"] as const;

export default async function StorePage() {
  const products = await getProducts();

  return (
    <>
      <PageHero title="KOTC Gear" subtitle="Built for the Circle. Official fight kits and merchandise." />

      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
          <div className="relative aspect-[21/9] overflow-hidden border border-border sm:aspect-[2.4/1]">
            <Image
              src={BRAND_ASSETS.gear}
              alt="Official KOTC men's and women's fight kits"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span>Performance</span>
            <span className="text-gold">·</span>
            <span>Comfort</span>
            <span className="text-gold">·</span>
            <span>Durability</span>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {CATEGORIES.map((cat) => {
            const catProducts = products.filter((p) => p.category === cat);
            if (catProducts.length === 0) return null;
            return (
              <div key={cat} className="mb-16">
                <h2 className="mb-6 font-display text-2xl tracking-widest text-foreground">{cat.replace("_", " ")}</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {catProducts.map((p) => (
                    <Link key={p.id} href={`/store/${p.slug}`} className="group border border-border bg-surface hover:border-gold/30">
                      {p.category === "FIGHT_KITS" || p.category === "APPAREL" ? (
                        <div className="relative aspect-square overflow-hidden">
                          <Image
                            src={BRAND_ASSETS.gear}
                            alt={p.name}
                            fill
                            sizes="(max-width: 640px) 100vw, 25vw"
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ) : (
                        <ProductPlaceholder name={p.name} />
                      )}
                      <div className="p-4">
                        {p.featured && <Badge className="mb-2">Featured</Badge>}
                        <h3 className="text-sm font-medium group-hover:text-gold">{p.name}</h3>
                        <p className="mt-2 font-display text-lg text-gold">${p.price.toFixed(2)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
