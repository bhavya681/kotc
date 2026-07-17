import { PrismaClient } from "@prisma/client";
import {
  divisions,
  fighters,
  events,
  rankings,
  articles,
  mediaAssets,
  products,
  partners,
  hallOfFame,
  championships,
} from "../data/seed";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  for (const d of divisions) {
    await prisma.division.upsert({
      where: { id: d.id },
      update: d,
      create: d,
    });
  }

  for (const f of fighters) {
    await prisma.fighter.upsert({
      where: { id: f.id },
      update: {
        ...f,
        social: f.social,
      },
      create: {
        ...f,
        social: f.social,
      },
    });
  }

  for (const c of championships) {
    await prisma.championship.upsert({
      where: { id: c.id },
      update: {
        divisionId: c.divisionId,
        championId: c.championId,
        reign: c.reign,
        defenses: c.defenses,
      },
      create: {
        id: c.id,
        divisionId: c.divisionId,
        championId: c.championId,
        reign: c.reign,
        defenses: c.defenses,
      },
    });
  }

  for (const e of events) {
    await prisma.event.upsert({
      where: { id: e.id },
      update: {
        slug: e.slug,
        name: e.name,
        subtitle: e.subtitle,
        date: new Date(e.date),
        venue: e.venue,
        city: e.city,
        country: e.country,
        isPPV: e.isPPV,
        status: e.status,
        posterUrl: e.posterUrl,
      },
      create: {
        id: e.id,
        slug: e.slug,
        name: e.name,
        subtitle: e.subtitle,
        date: new Date(e.date),
        venue: e.venue,
        city: e.city,
        country: e.country,
        isPPV: e.isPPV,
        status: e.status,
        posterUrl: e.posterUrl,
      },
    });

    for (const b of e.bouts) {
      await prisma.bout.upsert({
        where: { id: b.id },
        update: { ...b, eventId: e.id },
        create: { ...b, eventId: e.id },
      });
    }
  }

  for (const r of rankings) {
    await prisma.rankingEntry.upsert({
      where: { id: r.id },
      update: r,
      create: r,
    });
  }

  for (const a of articles) {
    await prisma.article.upsert({
      where: { id: a.id },
      update: { ...a, publishedAt: new Date(a.publishedAt) },
      create: { ...a, publishedAt: new Date(a.publishedAt) },
    });
  }

  for (const m of mediaAssets) {
    await prisma.mediaAsset.upsert({
      where: { id: m.id },
      update: { ...m, publishedAt: new Date(m.publishedAt) },
      create: { ...m, publishedAt: new Date(m.publishedAt) },
    });
  }

  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: p,
      create: p,
    });
  }

  for (const p of partners) {
    await prisma.partner.upsert({
      where: { id: p.id },
      update: p,
      create: p,
    });
  }

  for (const h of hallOfFame) {
    await prisma.hallOfFameEntry.upsert({
      where: { id: h.id },
      update: { ...h, inductedAt: new Date(h.inductedAt) },
      create: { ...h, inductedAt: new Date(h.inductedAt) },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
