"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Event } from "@/types";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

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
    <section className="relative overflow-hidden border-y border-border bg-surface">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-red/15 via-transparent to-gold/10" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-red">Upcoming PPV</p>
            <h2 className="mt-3 display-section font-display text-foreground">{event.name}</h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">{event.subtitle}</p>
            <p className="mt-2 text-sm tracking-wide text-gold">
              {formatDate(event.date)} — {event.venue}, {event.city}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/tickets">
                <Button size="lg" className="tracking-[0.15em]">Buy Tickets</Button>
              </Link>
              <Link href={`/events/${event.slug}`}>
                <Button variant="outline" size="lg" className="tracking-[0.15em]">Fight Card</Button>
              </Link>
              <Link href="/events">
                <Button variant="ghost" size="lg" className="tracking-[0.15em]">Watch Live</Button>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {units.map((u) => (
                <div
                  key={u.label}
                  className="border border-border bg-background/80 px-2 py-5 text-center backdrop-blur-sm sm:py-8"
                >
                  <p className="font-display text-3xl text-gold sm:text-5xl md:text-6xl">
                    {String(u.value).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-muted-foreground sm:text-[10px]">
                    {u.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
