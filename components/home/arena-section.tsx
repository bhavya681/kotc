import Image from "next/image";
import Link from "next/link";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { Button } from "@/components/ui/button";

const FEATURES = [
  "360° Viewing Experience",
  "Advanced Lighting & Sound",
  "Fighter Entrance Tunnel",
  "Premium VIP Seating",
  "18,000+ Capacity",
];

const SPECS = [
  { label: "Circle Diameter", value: "10.0M" },
  { label: "Outer Safety Area", value: "2.0M" },
  { label: "Floor", value: "High Grip Mat" },
  { label: "Boundary", value: "White Line" },
];

export function ArenaSection() {
  return (
    <section className="border-y border-border bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">The Venue</p>
            <h2 className="mt-2 font-display text-4xl tracking-widest text-foreground md:text-5xl">
              KOTC Arena
            </h2>
            <p className="mt-2 font-display text-xl tracking-wider text-gold">Built for Legends</p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Designed for one purpose — to crown the King of the Circle. Every detail. Every light.
              Every sound. Focused on the fight.
            </p>
            <ul className="mt-8 space-y-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {SPECS.map((s) => (
                <div key={s.label} className="border border-border bg-background p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
                  <p className="mt-1 font-display text-lg tracking-wider text-gold">{s.value}</p>
                </div>
              ))}
            </div>
            <Link href="/tickets" className="mt-8 inline-block">
              <Button>Get Tickets</Button>
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image
              src={BRAND_ASSETS.arena}
              alt="KOTC Arena interior with circular competition floor"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
