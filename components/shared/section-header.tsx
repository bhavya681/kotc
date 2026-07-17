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
    <div className={cn("mb-12 flex items-end justify-between gap-6 md:mb-14", className)}>
      <div>
        <h2 className="display-section font-display text-foreground">{title}</h2>
        {subtitle && (
          <p className="mt-3 max-w-xl text-sm text-muted-foreground md:text-base">{subtitle}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="nav-link shrink-0 pb-1 text-[11px] font-medium uppercase tracking-[0.25em] text-gold"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export function PageHero({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative border-b border-border bg-surface arena-grid pt-16 md:pt-20">
      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">King of the Circle</p>
        <h1 className="display-section font-display text-foreground md:text-[5.5rem]">{title}</h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

export function FighterPlaceholder({ name, accentColor }: { name: string; accentColor?: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
  return (
    <div
      className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#1a1a1a] via-surface to-background"
      style={{ borderBottom: accentColor ? `3px solid ${accentColor}` : undefined }}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: accentColor
            ? `radial-gradient(ellipse at 50% 80%, ${accentColor}40 0%, transparent 60%)`
            : "radial-gradient(ellipse at 50% 80%, #d4af3730 0%, transparent 60%)",
        }}
      />
      <span className="relative font-display text-6xl tracking-widest text-gold/25 md:text-7xl">
        {initials}
      </span>
    </div>
  );
}

export function ProductPlaceholder({ name }: { name: string }) {
  return (
    <div className="flex aspect-square w-full items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-background">
      <span className="font-display text-3xl tracking-[0.2em] text-gold/20">KOTC</span>
      <span className="sr-only">{name}</span>
    </div>
  );
}
