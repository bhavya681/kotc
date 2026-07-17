import type { Metadata } from "next";
import Image from "next/image";
import { BRAND } from "@/lib/constants";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { BrandLogo } from "@/components/brand/brand-logo";
import { PageHero } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("About", `About ${BRAND.fullName}.`, "/about");

export default function AboutPage() {
  return (
    <>
      <PageHero title="About KOTC" subtitle={BRAND.tagline} />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-12 flex justify-center">
            <BrandLogo size="xl" />
          </div>
          <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-muted-foreground">
            <p>
              <strong className="text-foreground">King of the Circle</strong> is a new global combat sport where the objective is controlling the arena. Force your opponent completely outside the competition circle to win the round.
            </p>
            <p>
              KOTC is not MMA. KOTC is not wrestling. KOTC is not judo. It is an entirely new discipline built around one defining concept: own the circle, become the king.
            </p>
            <p>
              With no judges, no decisions, and no ground fighting, every bout delivers a clear result. Athletes from MMA, wrestling, judo, BJJ, sambo, and kabaddi compete across eight divisions for championship belts with unique identities.
            </p>
          </div>

          <div className="mt-16">
            <h2 className="mb-6 text-center font-display text-3xl tracking-widest text-foreground">KOTC Arena</h2>
            <div className="relative aspect-[16/9] overflow-hidden border border-border">
              <Image
                src={BRAND_ASSETS.arena}
                alt="KOTC Arena — Built for Legends"
                fill
                sizes="100vw"
                className="object-cover object-top"
              />
            </div>
            <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
              Circular competition floor with black matte surface, white boundary, gold championship outline, and 360° audience seating. No cage. No ropes. Just the circle. Capacity: 18,000+ fans.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
