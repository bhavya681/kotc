import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDivision, getFightersForDivision, getRankings } from "@/lib/data";
import { PageHero, FighterPlaceholder } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { formatRecord } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const division = await getDivision(slug);
  if (!division) return pageMetadata("Division");
  return pageMetadata(division.name, division.description, `/divisions/${slug}`);
}

export default async function DivisionDetailPage({ params }: Props) {
  const { slug } = await params;
  const division = await getDivision(slug);
  if (!division) notFound();

  const fighters = await getFightersForDivision(slug);
  const rankings = await getRankings(slug);
  const champion = fighters.find((f) => f.isChampion);

  return (
    <>
      <PageHero
        title={`${division.emoji} ${division.name}`}
        subtitle={division.description}
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {champion && (
            <div className="mb-16 border border-gold/30 bg-surface p-8">
              <Badge variant="champion" className="mb-4">Reigning Champion</Badge>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="w-32 shrink-0 overflow-hidden">
                  <FighterPlaceholder name={champion.name} accentColor={division.accentColor} />
                </div>
                <div>
                  <Link href={`/roster/${champion.slug}`} className="font-display text-3xl tracking-widest text-gold hover:underline">
                    {champion.name}
                  </Link>
                  <p className="mt-2 text-sm text-muted-foreground">{formatRecord(champion.wins, champion.losses, champion.draws)} — {champion.style}</p>
                </div>
              </div>
            </div>
          )}

          <h2 className="mb-8 font-display text-2xl tracking-widest">Division Fighters</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fighters.map((f) => (
              <Link key={f.id} href={`/roster/${f.slug}`} className="group flex items-center gap-4 border border-border bg-surface p-4 hover:border-gold/30">
                <div className="h-16 w-12 shrink-0 overflow-hidden">
                  <FighterPlaceholder name={f.name} accentColor={division.accentColor} />
                </div>
                <div>
                  <p className="font-display text-lg tracking-wider group-hover:text-gold">{f.name}</p>
                  <p className="text-xs text-muted-foreground">{formatRecord(f.wins, f.losses, f.draws)}</p>
                </div>
              </Link>
            ))}
          </div>

          {rankings.length > 0 && (
            <div className="mt-16">
              <h2 className="mb-8 font-display text-2xl tracking-widest">Rankings</h2>
              <div className="space-y-2">
                {rankings.slice(0, 10).map((r) => (
                  <div key={r.id} className="flex items-center gap-4 border border-border bg-background px-4 py-3">
                    <span className="w-8 font-display text-lg text-gold">{r.isChampion ? "C" : r.rank}</span>
                    <Link href={`/roster/${r.fighterSlug}`} className="flex-1 hover:text-gold">{r.fighterName}</Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
