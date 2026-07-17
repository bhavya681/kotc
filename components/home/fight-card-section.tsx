import Link from "next/link";
import type { Event } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";

export function FightCardSection({ event }: { event: Event }) {
  const mainEvent = event.bouts.find((b) => b.isMainEvent);
  const coMain = event.bouts.find((b) => b.isCoMain);
  const undercard = event.bouts.filter((b) => !b.isMainEvent && !b.isCoMain);

  return (
    <section className="border-y border-border bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader title="Upcoming Fight Card" subtitle={event.name} href={`/events/${event.slug}`} linkLabel="Full Card" />
        <div className="space-y-4">
          {mainEvent && <BoutRow bout={mainEvent} label="Main Event" />}
          {coMain && <BoutRow bout={coMain} label="Co-Main Event" />}
          {undercard.slice(0, 3).map((bout) => (
            <BoutRow key={bout.id} bout={bout} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BoutRow({ bout, label }: { bout: Event["bouts"][0]; label?: string }) {
  return (
    <div className="flex flex-col gap-3 border border-border bg-background p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {label && <Badge className="mb-2">{label}</Badge>}
        <div className="flex items-center gap-4">
          <Link href={`/roster/${bout.fighterASlug}`} className="font-display text-xl tracking-wider hover:text-gold">
            {bout.fighterAName}
          </Link>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">vs</span>
          <Link href={`/roster/${bout.fighterBSlug}`} className="font-display text-xl tracking-wider hover:text-gold">
            {bout.fighterBName}
          </Link>
        </div>
      </div>
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{bout.weightClass}</p>
    </div>
  );
}
