import { getUpcomingEvent } from "@/lib/data";
import { HeroSection } from "@/components/home/hero-section";
import { PPVCountdown } from "@/components/home/ppv-countdown";
import { ChampionsSection } from "@/components/home/champions-section";
import { FightCardSection } from "@/components/home/fight-card-section";
import { ArenaSection } from "@/components/home/arena-section";
import { GearSection } from "@/components/home/gear-section";
import { StatsSection } from "@/components/home/stats-section";
import { NewsSection, VideosSection, SponsorsSection } from "@/components/home/news-videos-sponsors";

export default async function HomePage() {
  const upcomingEvent = await getUpcomingEvent();

  return (
    <>
      <HeroSection />
      {upcomingEvent && <PPVCountdown event={upcomingEvent} />}
      <StatsSection />
      <ChampionsSection />
      {upcomingEvent && <FightCardSection event={upcomingEvent} />}
      <ArenaSection />
      <GearSection />
      <NewsSection />
      <VideosSection />
      <SponsorsSection />
    </>
  );
}
