import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFighter, getDivision } from "@/lib/data";
import { fighters } from "@/data/seed/fighters";
import { FighterPlaceholder } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { formatRecord } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return fighters.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const fighter = await getFighter(slug);
  if (!fighter) return pageMetadata("Fighter");
  return pageMetadata(fighter.name, fighter.bio, `/roster/${slug}`);
}

export default async function FighterPage({ params }: Props) {
  const { slug } = await params;
  const fighter = await getFighter(slug);
  if (!fighter) notFound();

  const division = await getDivision(fighter.divisionSlug);

  return (
    <>
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="max-w-sm">
              <FighterPlaceholder name={fighter.name} accentColor={division?.accentColor} />
            </div>
            <div>
              {fighter.isChampion && <Badge variant="champion" className="mb-4">Champion</Badge>}
              <h1 className="font-display text-5xl tracking-widest text-foreground md:text-6xl">{fighter.name}</h1>
              {fighter.nickname && <p className="mt-2 font-display text-2xl tracking-wider text-gold">&quot;{fighter.nickname}&quot;</p>}
              <p className="mt-4 text-sm text-muted-foreground">{fighter.nationality} · {division?.name}</p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Stat label="Record" value={formatRecord(fighter.wins, fighter.losses, fighter.draws)} />
                <Stat label="Weight" value={`${fighter.weight} kg`} />
                <Stat label="Height" value={fighter.height} />
                <Stat label="Reach" value={fighter.reach} />
              </div>

              <div className="mt-8">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Style</p>
                <p className="mt-1 text-foreground">{fighter.style}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl tracking-widest">Bio</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{fighter.bio}</p>

              <h2 className="mt-12 font-display text-2xl tracking-widest">Achievements</h2>
              <ul className="mt-4 space-y-2">
                {fighter.achievements.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="text-gold">◆</span> {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl tracking-widest">Details</h2>
              <dl className="mt-4 space-y-4">
                <Detail label="Background" value={fighter.background} />
                <Detail label="Division" value={division?.name ?? fighter.divisionSlug} />
                <Detail label="Nationality" value={fighter.nationality} />
              </dl>
              {fighter.social.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-xs uppercase tracking-wider text-muted-foreground">Social</h3>
                  <div className="mt-2 space-y-1">
                    {fighter.social.map((s) => (
                      <p key={s.handle} className="text-sm text-gold">{s.handle}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-border bg-background p-4">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-xl tracking-wider text-foreground">{value}</p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm text-foreground">{value}</dd>
    </div>
  );
}
