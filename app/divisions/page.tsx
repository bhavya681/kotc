import type { Metadata } from "next";
import Link from "next/link";
import { getDivisions } from "@/lib/data";
import { PageHero } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Divisions",
  "Eight weight classes across men's and women's competition.",
  "/divisions"
);

export default async function DivisionsPage() {
  const divisions = await getDivisions();
  const men = divisions.filter((d) => d.gender === "MEN");
  const women = divisions.filter((d) => d.gender === "WOMEN");

  return (
    <>
      <PageHero title="Divisions" subtitle="Eight weight classes. Eight paths to the throne." />
      <section className="section-space">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <DivisionGroup title="Men's Divisions" divisions={men} />
          <DivisionGroup title="Women's Divisions" divisions={women} className="mt-20" />
        </div>
      </section>
    </>
  );
}

function DivisionGroup({
  title,
  divisions,
  className,
}: {
  title: string;
  divisions: Awaited<ReturnType<typeof getDivisions>>;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="mb-10 font-display text-3xl tracking-[0.15em] text-foreground md:text-4xl">
        {title}
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {divisions.map((d) => (
          <Link
            key={d.id}
            href={`/divisions/${d.slug}`}
            className="panel panel-shine group relative overflow-hidden p-8"
            style={{ borderTopColor: d.accentColor, borderTopWidth: 3 }}
          >
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
              style={{ background: d.accentColor }}
            />
            <span className="text-4xl">{d.emoji}</span>
            <h3 className="mt-6 font-display text-3xl tracking-[0.12em] text-foreground transition-colors group-hover:text-gold">
              {d.name}
            </h3>
            <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              {d.weightMin != null && d.weightMax != null
                ? `${d.weightMin}-${d.weightMax}kg`
                : d.weightMax != null
                  ? `≤${d.weightMax}kg`
                  : d.weightMin != null
                    ? `${d.weightMin}kg+`
                    : ""}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
            <p className="mt-6 text-[11px] uppercase tracking-[0.25em] text-gold opacity-0 transition-opacity group-hover:opacity-100">
              Enter Division →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
