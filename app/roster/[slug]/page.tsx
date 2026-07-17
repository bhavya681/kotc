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
  const winRate = Math.round((fighter.wins / Math.max(fighter.wins + fighter.losses + fighter.draws, 1)) * 100);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-surface pt-16 md:pt-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background: division
              ? `radial-gradient(ellipse at 20% 50%, ${division.accentColor}25 0%, transparent 50%)`
              : undefined,
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="relative mx-auto w-full max-w-md overflow-hidden border border-border lg:mx-0">
              <FighterPlaceholder name={fighter.name} accentColor={division?.accentColor} />
              {fighter.isChampion && (
                <div className="absolute left-4 top-4">
                  <Badge variant="champion">Reigning Champion</Badge>
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-[11px] uppercase tracking-[0.4em] text-gold">
                {division?.emoji} {division?.name}
              </p>
              <h1 className="mt-4 font-display text-5xl tracking-[0.08em] text-foreground md:text-7xl lg:text-8xl">
                {fighter.name}
              </h1>
              {fighter.nickname && (
                <p className="mt-3 font-display text-2xl tracking-[0.15em] text-gold md:text-3xl">
                  &quot;{fighter.nickname}&quot;
                </p>
              )}
              <p className="mt-4 text-sm uppercase tracking-[0.2em] text-muted-foreground">
                {fighter.nationality} · {fighter.background}
              </p>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Stat label="Record" value={formatRecord(fighter.wins, fighter.losses, fighter.draws)} />
                <Stat label="Weight" value={`${fighter.weight} kg`} />
                <Stat label="Height" value={fighter.height} />
                <Stat label="Reach" value={fighter.reach} />
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Stat label="Win Rate" value={`${winRate}%`} accent />
                <Stat label="Style" value={fighter.style.split("/")[0].trim()} />
                <Stat label="Division" value={division?.name.replace(" Division", "") ?? "—"} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl tracking-[0.15em] md:text-4xl">Career</h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {fighter.bio}
              </p>

              <h2 className="mt-16 font-display text-3xl tracking-[0.15em] md:text-4xl">Achievements</h2>
              <ul className="mt-6 space-y-4">
                {fighter.achievements.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-3 border-l-2 border-gold/40 pl-4 text-sm text-muted-foreground md:text-base"
                  >
                    <span className="mt-1 text-gold">◆</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="panel panel-static sticky top-28 p-6 md:p-8">
                <h2 className="font-display text-2xl tracking-[0.15em]">Details</h2>
                <dl className="mt-6 space-y-5">
                  <Detail label="Background" value={fighter.background} />
                  <Detail label="Division" value={division?.name ?? fighter.divisionSlug} />
                  <Detail label="Nationality" value={fighter.nationality} />
                  <Detail label="Style" value={fighter.style} />
                </dl>
                {fighter.social.length > 0 && (
                  <div className="mt-8 border-t border-border pt-6">
                    <h3 className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Social</h3>
                    <div className="mt-3 space-y-2">
                      {fighter.social.map((s) => (
                        <p key={s.handle} className="text-sm text-gold">
                          {s.handle}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
                <Link
                  href="/store"
                  className="mt-8 block text-center text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-gold"
                >
                  Shop Merch →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="border border-border bg-background/60 p-4 backdrop-blur-sm">
      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      <p className={`mt-1 font-display text-xl tracking-wider ${accent ? "text-gold" : "text-foreground"}`}>
        {value}
      </p>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm text-foreground">{value}</dd>
    </div>
  );
}
