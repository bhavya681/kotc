import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent } from "@/lib/data";
import { PPVCountdown } from "@/components/home/ppv-countdown";
import { FighterPlaceholder } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return pageMetadata("Event");
  return pageMetadata(event.name, event.subtitle, `/events/${slug}`);
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const sortedBouts = [...event.bouts].sort((a, b) => a.cardOrder - b.cardOrder);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-surface arena-grid pt-16 md:pt-20">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-wrap items-center gap-2">
            {event.isPPV && <Badge>PPV</Badge>}
            <Badge variant="secondary">{event.status}</Badge>
          </div>
          <h1 className="mt-6 font-display text-5xl tracking-[0.08em] text-foreground md:text-7xl lg:text-8xl">
            {event.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{event.subtitle}</p>
          <p className="mt-4 font-display text-xl tracking-wider text-gold">{formatDate(event.date)}</p>
          <p className="mt-1 text-sm uppercase tracking-[0.2em] text-muted-foreground">
            {event.venue} — {event.city}, {event.country}
          </p>
        </div>
      </section>

      {event.status === "UPCOMING" && <PPVCountdown event={event} />}

      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="mb-10 font-display text-4xl tracking-[0.12em] md:text-5xl">Fight Card</h2>
          <div className="space-y-5">
            {sortedBouts.map((bout) => (
              <div
                key={bout.id}
                className={`panel panel-shine overflow-hidden p-5 md:p-8 ${
                  bout.isMainEvent ? "border-gold/30" : ""
                }`}
              >
                <div className="mb-6 flex flex-wrap items-center gap-2">
                  {bout.isMainEvent && <Badge variant="champion">Main Event</Badge>}
                  {bout.isCoMain && <Badge>Co-Main</Badge>}
                  <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    {bout.weightClass}
                  </span>
                </div>
                <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <FighterSide name={bout.fighterAName} slug={bout.fighterASlug} />
                  <div className="flex flex-col items-center px-4">
                    <span className="font-display text-3xl tracking-[0.3em] text-gold">VS</span>
                  </div>
                  <FighterSide name={bout.fighterBName} slug={bout.fighterBSlug} reverse />
                </div>
                {bout.result && bout.method && (
                  <p className="mt-6 border-t border-border pt-4 text-sm text-gold">
                    Result: {bout.method}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FighterSide({
  name,
  slug,
  reverse,
}: {
  name: string;
  slug: string;
  reverse?: boolean;
}) {
  return (
    <Link
      href={`/roster/${slug}`}
      className={`group flex flex-1 items-center gap-4 ${reverse ? "sm:flex-row-reverse sm:text-right" : ""}`}
    >
      <div className="h-24 w-20 shrink-0 overflow-hidden border border-border img-zoom sm:h-28 sm:w-24">
        <FighterPlaceholder name={name} />
      </div>
      <div>
        <p className="font-display text-2xl tracking-[0.1em] transition-colors group-hover:text-gold md:text-3xl">
          {name}
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Profile</p>
      </div>
    </Link>
  );
}
