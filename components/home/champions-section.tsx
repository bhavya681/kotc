import Link from "next/link";
import { getDivisions, getChampions } from "@/lib/data";
import { SectionHeader, FighterPlaceholder } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";

export async function ChampionsSection() {
  const divisions = await getDivisions();
  const championFighters = await getChampions();

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader title="Current Champions" subtitle="Every division. One circle. One king." href="/championships" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {championFighters.map((champion) => {
            const division = divisions.find((d) => d.id === champion.divisionId);
            return (
              <Link
                key={champion.id}
                href={`/roster/${champion.slug}`}
                className="group border border-border bg-surface transition-all hover:border-gold/40"
              >
                <div className="belt-3d overflow-hidden">
                  <FighterPlaceholder name={champion.name} accentColor={division?.accentColor} />
                </div>
                <div className="p-5">
                  <Badge variant="champion" className="mb-3">Champion</Badge>
                  <h3 className="font-display text-xl tracking-wider text-foreground group-hover:text-gold">
                    {champion.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {division?.emoji} {division?.name}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
