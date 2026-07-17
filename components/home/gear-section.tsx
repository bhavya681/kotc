import Image from "next/image";
import Link from "next/link";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { Button } from "@/components/ui/button";

export function GearSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">Official Merch</p>
            <h2 className="mt-2 font-display text-4xl tracking-widest text-foreground md:text-5xl">
              KOTC Gear
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">Built for the Circle. Performance. Comfort. Durability.</p>
          </div>
          <Link href="/store">
            <Button variant="outline">Shop Store</Button>
          </Link>
        </div>
        <div className="relative aspect-[21/9] overflow-hidden border border-border bg-surface sm:aspect-[2.4/1]">
          <Image
            src={BRAND_ASSETS.gear}
            alt="Official KOTC fight kits — men's and women's gear in multiple colorways"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <p className="mt-6 text-center font-display text-sm tracking-[0.25em] text-red">
          One Circle. One Rule. One King.
        </p>
      </div>
    </section>
  );
}
