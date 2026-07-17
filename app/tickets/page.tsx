import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getUpcomingEvents } from "@/lib/data";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { PageHero } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Tickets", "Get tickets to upcoming KOTC events.", "/tickets");

export default async function TicketsPage() {
  const events = await getUpcomingEvents();

  return (
    <>
      <PageHero title="Tickets" subtitle="Be there when history is made in the circle." />

      <section className="border-b border-border">
        <div className="relative mx-auto aspect-[21/9] max-w-7xl overflow-hidden lg:aspect-[2.8/1]">
          <Image
            src={BRAND_ASSETS.arena}
            alt="KOTC Arena — experience fight night live"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:left-10">
            <p className="font-display text-2xl tracking-widest text-foreground md:text-3xl">18,000+ Fans</p>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">360° Viewing · VIP Lounges · Exclusive Entry</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="space-y-6">
            {events.map((event) => (
              <div key={event.id} className="border border-border bg-surface p-8">
                <h2 className="font-display text-2xl tracking-widest text-foreground">{event.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{formatDate(event.date)}</p>
                <p className="text-sm text-muted-foreground">{event.venue}, {event.city}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button>Buy Tickets</Button>
                  <Link href={`/events/${event.slug}`}>
                    <Button variant="outline">View Fight Card</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-xs text-muted-foreground">
            Ticketing integration coming soon. Register interest via the contact page.
          </p>
        </div>
      </section>
    </>
  );
}
