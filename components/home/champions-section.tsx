import Link from "next/link";
import { getDivisions, getChampions } from "@/lib/data";
import { SectionHeader, FighterPlaceholder } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export async function ChampionsSection() {
  const divisions = await getDivisions();
  const championFighters = await getChampions();

  return (
    <section className="section-space">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Reveal>
          <SectionHeader
            title="Current Champions"
            subtitle="Every division. One circle. One king."
            href="/championships"
          />
        </Reveal>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {championFighters.map((champion) => {
            const division = divisions.find((d) => d.id === champion.divisionId);
            return (
              <StaggerItem key={champion.id}>
                <Link
                  href={`/roster/${champion.slug}`}
                  className="panel panel-shine group block overflow-hidden"
                >
                  <div className="belt-3d img-zoom overflow-hidden">
                    <FighterPlaceholder name={champion.name} accentColor={division?.accentColor} />
                  </div>
                  <div className="p-5 md:p-6">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <Badge variant="champion">Champion</Badge>
                      <span className="text-lg" aria-hidden>{division?.emoji}</span>
                    </div>
                    <h3 className="display-card font-display text-foreground transition-colors group-hover:text-gold">
                      {champion.name}
                    </h3>
                    <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      {division?.name}
                    </p>
                    {champion.nickname && (
                      <p className="mt-1 text-xs italic text-gold/80">&quot;{champion.nickname}&quot;</p>
                    )}
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
