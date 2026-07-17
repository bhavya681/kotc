import type { Metadata } from "next";
import { getPartners } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Partners", "Official KOTC partners and sponsors.", "/partners");

export default async function PartnersPage() {
  const partners = await getPartners();
  const tiers = ["TITLE", "OFFICIAL", "MEDIA"] as const;

  return (
    <>
      <PageHero title="Partners" subtitle="The brands behind the circle." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {tiers.map((tier) => {
            const tierPartners = partners.filter((p) => p.tier === tier);
            if (tierPartners.length === 0) return null;
            return (
              <div key={tier} className="mb-16">
                <h2 className="mb-8 font-display text-2xl tracking-widest text-foreground">{tier} Partners</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {tierPartners.map((p) => (
                    <div key={p.id} className="flex h-32 items-center justify-center border border-border bg-surface">
                      <p className="font-display text-xl tracking-widest text-muted-foreground">{p.name}</p>
                    </div>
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
