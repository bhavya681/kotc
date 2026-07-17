import type { Metadata } from "next";
import Link from "next/link";
import { getChampionships } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Championships",
  "Every division has a unique belt, accent color, and identity.",
  "/championships"
);

export default async function ChampionshipsPage() {
  const championships = await getChampionships();

  return (
    <>
      <PageHero title="Championships" subtitle="Every division. Unique belt. Unique identity." />
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {championships.map((c) => (
              <div
                key={c.id}
                className="panel panel-shine overflow-hidden"
                style={{ borderTopColor: c.accentColor, borderTopWidth: 3 }}
              >
                <div className="belt-3d flex aspect-square items-center justify-center bg-gradient-to-b from-[#1a1a1a] to-background">
                  <div
                    className="relative flex h-28 w-44 items-center justify-center border-2"
                    style={{
                      borderColor: c.accentColor,
                      background: `linear-gradient(145deg, ${c.accentColor}22 0%, #111 50%, ${c.accentColor}18 100%)`,
                      boxShadow: `0 0 40px -10px ${c.accentColor}80`,
                    }}
                  >
                    <span
                      className="font-display text-3xl tracking-[0.2em]"
                      style={{ color: c.accentColor }}
                    >
                      KOTC
                    </span>
                    <div
                      className="absolute -top-2 left-1/2 h-3 w-8 -translate-x-1/2"
                      style={{ background: c.accentColor, clipPath: "polygon(20% 100%, 50% 0%, 80% 100%)" }}
                    />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl tracking-[0.12em] text-foreground md:text-2xl">
                    {c.divisionName}
                  </h3>
                  {c.championName ? (
                    <>
                      <Badge variant="champion" className="mt-4">
                        Champion
                      </Badge>
                      <Link
                        href={`/roster/${c.championSlug}`}
                        className="mt-3 block font-display text-xl tracking-[0.1em] text-gold hover:underline"
                      >
                        {c.championName}
                      </Link>
                      <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                        Reign {c.reign} · {c.defenses} defenses
                      </p>
                    </>
                  ) : (
                    <p className="mt-4 text-sm text-muted-foreground">Vacant</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
