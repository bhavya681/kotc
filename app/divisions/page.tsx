import type { Metadata } from "next";
import Link from "next/link";
import { getDivisions } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Divisions", "Eight weight classes across men's and women's competition.", "/divisions");

export default async function DivisionsPage() {
  const divisions = await getDivisions();
  const men = divisions.filter((d) => d.gender === "MEN");
  const women = divisions.filter((d) => d.gender === "WOMEN");

  return (
    <>
      <PageHero title="Divisions" subtitle="Eight weight classes. Eight paths to the throne." />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <DivisionGroup title="Men's Divisions" divisions={men} />
          <DivisionGroup title="Women's Divisions" divisions={women} className="mt-16" />
        </div>
      </section>
    </>
  );
}

function DivisionGroup({ title, divisions, className }: { title: string; divisions: Awaited<ReturnType<typeof getDivisions>>; className?: string }) {
  return (
    <div className={className}>
      <h2 className="mb-8 font-display text-3xl tracking-widest text-foreground">{title}</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {divisions.map((d) => (
          <Link
            key={d.id}
            href={`/divisions/${d.slug}`}
            className="group border border-border bg-surface p-8 transition-all hover:border-gold/40"
            style={{ borderTopColor: d.accentColor, borderTopWidth: 3 }}
          >
            <span className="text-3xl">{d.emoji}</span>
            <h3 className="mt-4 font-display text-2xl tracking-widest text-foreground group-hover:text-gold">{d.name}</h3>
            <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
              {d.weightMin != null && d.weightMax != null
                ? `${d.weightMin}-${d.weightMax}kg`
                : d.weightMax != null
                  ? `≤${d.weightMax}kg`
                  : d.weightMin != null
                    ? `${d.weightMin}kg+`
                    : ""}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
