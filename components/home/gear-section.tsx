import Image from "next/image";
import Link from "next/link";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function GearSection() {
  return (
    <section className="section-space">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-gold">Official Merch</p>
              <h2 className="mt-2 display-section font-display text-foreground">KOTC Gear</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Built for the Circle. Performance. Comfort. Durability.
              </p>
            </div>
            <Link href="/store">
              <Button variant="outline" className="tracking-[0.15em]">Shop Store</Button>
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="panel panel-shine relative aspect-[21/9] overflow-hidden sm:aspect-[2.4/1]">
            <div className="img-zoom absolute inset-0">
              <Image
                src={BRAND_ASSETS.gear}
                alt="Official KOTC fight kits — men's and women's gear"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
          <p className="mt-8 text-center font-display text-sm tracking-[0.35em] text-red md:text-base">
            One Circle. One Rule. One King.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
