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
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="mb-8 font-display text-3xl tracking-[0.15em] text-foreground md:text-4xl">
            Upcoming
          </h2>
          <div className="space-y-5">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} featured />
            ))}
          </div>

          {past.length > 0 && (
            <>
              <h2 className="mb-8 mt-20 font-display text-3xl tracking-[0.15em] text-muted-foreground md:text-4xl">
                Past Events
              </h2>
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

function EventCard({
  event,
  featured,
}: {
  event: Awaited<ReturnType<typeof getEvents>>[0];
  featured?: boolean;
}) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className={`panel panel-shine group flex flex-col gap-6 p-6 transition-colors sm:flex-row sm:items-center sm:justify-between md:p-8 ${
        featured ? "border-gold/25" : ""
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {event.isPPV && <Badge>PPV</Badge>}
          <Badge variant={event.status === "COMPLETED" ? "secondary" : "default"}>
            {event.status}
          </Badge>
        </div>
        <h3 className="mt-4 font-display text-3xl tracking-[0.1em] transition-colors group-hover:text-gold md:text-4xl">
          {event.name}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{event.subtitle}</p>
      </div>
      <div className="sm:text-right">
        <p className="font-display text-xl tracking-wider text-gold">{formatDate(event.date)}</p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {event.venue}, {event.city}
        </p>
        <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground group-hover:text-gold">
          View Card →
        </p>
      </div>
    </Link>
  );
}
