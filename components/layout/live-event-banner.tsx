import Link from "next/link";
import { getUpcomingEvent } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export async function LiveEventBanner() {
  const event = await getUpcomingEvent();
  if (!event) return null;

  return (
    <div className="border-b border-gold/20 bg-gradient-to-r from-red/20 via-background to-red/20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 sm:flex-row lg:px-8">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
          </span>
          <p className="text-xs font-medium uppercase tracking-wider text-foreground">
            Upcoming PPV — <span className="text-gold">{event.name}</span>
          </p>
          <span className="hidden text-xs text-muted-foreground sm:inline">
            {formatDate(event.date)}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href={`/events/${event.slug}`}
            className="text-xs font-medium uppercase tracking-wider text-gold hover:underline"
          >
            Fight Card
          </Link>
          <Link
            href="/tickets"
            className="text-xs font-medium uppercase tracking-wider text-foreground hover:text-gold"
          >
            Buy Tickets
          </Link>
        </div>
      </div>
    </div>
  );
}
