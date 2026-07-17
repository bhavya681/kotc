"use client";

import Link from "next/link";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Reveal } from "@/components/motion/reveal";

const STATS = [
  { value: 58, suffix: "+", label: "Elite Athletes" },
  { value: 8, suffix: "", label: "Divisions" },
  { value: 24, suffix: "", label: "Nations" },
  { value: 18000, suffix: "+", label: "Arena Capacity" },
];

export function StatsSection() {
  return (
    <section className="border-y border-border bg-background py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-5xl tracking-wider text-gold md:text-6xl lg:text-7xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-12 text-center text-sm text-muted-foreground">
            Representing wrestling, judo, MMA, BJJ, sambo, and kabaddi — united by the circle.{" "}
            <Link href="/about" className="text-gold hover:underline">
              Learn more
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
