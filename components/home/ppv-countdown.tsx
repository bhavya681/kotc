"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Event } from "@/types";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function getTimeLeft(targetDate: string) {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function PPVCountdown({ event }: { event: Event }) {
  const [time, setTime] = useState(getTimeLeft(event.date));

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft(event.date)), 1000);
    return () => clearInterval(interval);
  }, [event.date]);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Min", value: time.minutes },
    { label: "Sec", value: time.seconds },
  ];

  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-red">Upcoming PPV</p>
            <h2 className="mt-2 font-display text-4xl tracking-widest text-foreground md:text-5xl">{event.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{event.subtitle}</p>
            <p className="mt-1 text-sm text-gold">{formatDate(event.date)} — {event.venue}, {event.city}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/tickets"><Button>Buy Tickets</Button></Link>
              <Link href={`/events/${event.slug}`}><Button variant="outline">Fight Card</Button></Link>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {units.map((u) => (
              <div key={u.label} className="border border-border bg-background p-4 text-center">
                <p className="font-display text-4xl text-gold md:text-5xl">{String(u.value).padStart(2, "0")}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{u.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
