import Link from "next/link";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
};

export function SectionHeader({ title, subtitle, href, linkLabel = "View All", className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-10 flex items-end justify-between gap-4", className)}>
      <div>
        <h2 className="font-display text-4xl tracking-widest text-foreground md:text-5xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-xl text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="shrink-0 text-xs font-medium uppercase tracking-wider text-gold hover:underline">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export function PageHero({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <section className="relative border-b border-border bg-surface arena-grid">
      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <h1 className="font-display text-5xl tracking-widest text-foreground md:text-7xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}

export function FighterPlaceholder({ name, accentColor }: { name: string; accentColor?: string }) {
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2);
  return (
    <div
      className="flex aspect-[3/4] w-full items-center justify-center bg-gradient-to-b from-surface to-background"
      style={{ borderBottom: accentColor ? `3px solid ${accentColor}` : undefined }}
    >
      <span className="font-display text-6xl text-gold/30">{initials}</span>
    </div>
  );
}

export function ProductPlaceholder({ name }: { name: string }) {
  return (
    <div className="flex aspect-square w-full items-center justify-center bg-gradient-to-br from-surface to-background">
      <span className="font-display text-2xl text-gold/20">KOTC</span>
    </div>
  );
}
