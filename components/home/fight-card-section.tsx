import Link from "next/link";
import type { Event } from "@/types";
import { SectionHeader, FighterPlaceholder } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export function FightCardSection({ event }: { event: Event }) {
  const mainEvent = event.bouts.find((b) => b.isMainEvent);
  const coMain = event.bouts.find((b) => b.isCoMain);
  const undercard = event.bouts.filter((b) => !b.isMainEvent && !b.isCoMain);

  return (
    <section className="section-space border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <SectionHeader
            title="Upcoming Fight Card"
            subtitle={event.name}
            href={`/events/${event.slug}`}
            linkLabel="Full Card"
          />
        </Reveal>
        <Stagger className="space-y-4">
          {mainEvent && (
            <StaggerItem>
              <MatchupCard bout={mainEvent} label="Main Event" featured />
            </StaggerItem>
          )}
          {coMain && (
            <StaggerItem>
              <MatchupCard bout={coMain} label="Co-Main Event" />
            </StaggerItem>
          )}
          {undercard.slice(0, 3).map((bout) => (
            <StaggerItem key={bout.id}>
              <MatchupCard bout={bout} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function MatchupCard({
  bout,
  label,
  featured,
}: {
  bout: Event["bouts"][0];
  label?: string;
  featured?: boolean;
}) {
  return (
    <div
      className={`panel panel-shine overflow-hidden ${featured ? "border-gold/30" : ""}`}
    >
      <div className="flex flex-col gap-6 p-5 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex-1">
          {label && (
            <Badge className="mb-4" variant={featured ? "champion" : "default"}>
              {label}
            </Badge>
          )}
          <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6">
            <FighterSide name={bout.fighterAName} slug={bout.fighterASlug} align="left" />
            <div className="flex shrink-0 flex-col items-center justify-center px-2">
              <span className="font-display text-2xl tracking-[0.3em] text-gold md:text-3xl">VS</span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {bout.weightClass}
              </span>
            </div>
            <FighterSide name={bout.fighterBName} slug={bout.fighterBSlug} align="right" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FighterSide({
  name,
  slug,
  align,
}: {
  name: string;
  slug: string;
  align: "left" | "right";
}) {
  return (
    <Link
      href={`/roster/${slug}`}
      className={`group flex flex-1 items-center gap-4 ${align === "right" ? "sm:flex-row-reverse sm:text-right" : ""}`}
    >
      <div className="h-20 w-16 shrink-0 overflow-hidden border border-border img-zoom sm:h-24 sm:w-20">
        <FighterPlaceholder name={name} />
      </div>
      <div>
        <p className="display-card font-display text-foreground transition-colors group-hover:text-gold">
          {name}
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">View Profile</p>
      </div>
    </Link>
  );
}
