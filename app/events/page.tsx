import type { Metadata } from "next";
import Link from "next/link";
import { getEvents, getUpcomingEvents, getPastEvents } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Events", "Upcoming and past King of the Circle events.", "/events");

export default async function EventsPage() {
  const upcoming = await getUpcomingEvents();
  const past = await getPastEvents();

  return (
    <>
      <PageHero title="Events" subtitle="PPV spectacles and championship nights." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="mb-8 font-display text-2xl tracking-widest text-foreground">Upcoming</h2>
          <div className="space-y-4">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          {past.length > 0 && (
            <>
              <h2 className="mb-8 mt-16 font-display text-2xl tracking-widest text-muted-foreground">Past Events</h2>
              <div className="space-y-4">
                {past.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

function EventCard({ event }: { event: Awaited<ReturnType<typeof getEvents>>[0] }) {
  return (
    <Link href={`/events/${event.slug}`} className="group flex flex-col gap-4 border border-border bg-surface p-6 transition-colors hover:border-gold/30 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          {event.isPPV && <Badge>PPV</Badge>}
          <Badge variant={event.status === "COMPLETED" ? "secondary" : "default"}>{event.status}</Badge>
        </div>
        <h3 className="mt-2 font-display text-2xl tracking-widest group-hover:text-gold">{event.name}</h3>
        <p className="text-sm text-muted-foreground">{event.subtitle}</p>
      </div>
      <div className="text-right">
        <p className="text-sm text-gold">{formatDate(event.date)}</p>
        <p className="text-xs text-muted-foreground">{event.venue}, {event.city}</p>
      </div>
    </Link>
  );
}
