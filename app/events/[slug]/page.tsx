import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent } from "@/lib/data";
import { PPVCountdown } from "@/components/home/ppv-countdown";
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
      <section className="border-b border-border bg-surface arena-grid">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {event.isPPV && <Badge>PPV</Badge>}
            <Badge variant="secondary">{event.status}</Badge>
          </div>
          <h1 className="mt-4 font-display text-5xl tracking-widest text-foreground md:text-7xl">{event.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{event.subtitle}</p>
          <p className="mt-2 text-sm text-gold">{formatDate(event.date)}</p>
          <p className="text-sm text-muted-foreground">{event.venue} — {event.city}, {event.country}</p>
        </div>
      </section>

      {event.status === "UPCOMING" && <PPVCountdown event={event} />}

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="mb-8 font-display text-3xl tracking-widest">Fight Card</h2>
          <div className="space-y-4">
            {sortedBouts.map((bout) => (
              <div key={bout.id} className="border border-border bg-background p-6">
                <div className="flex flex-wrap items-center gap-2">
                  {bout.isMainEvent && <Badge>Main Event</Badge>}
                  {bout.isCoMain && <Badge variant="secondary">Co-Main</Badge>}
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">{bout.weightClass}</span>
                </div>
                <div className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6">
                  <Link href={`/roster/${bout.fighterASlug}`} className="font-display text-2xl tracking-wider hover:text-gold">
                    {bout.fighterAName}
                  </Link>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">vs</span>
                  <Link href={`/roster/${bout.fighterBSlug}`} className="font-display text-2xl tracking-wider hover:text-gold">
                    {bout.fighterBName}
                  </Link>
                </div>
                {bout.result && bout.method && (
                  <p className="mt-3 text-sm text-gold">Result: {bout.method}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
