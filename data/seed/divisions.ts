import type { Division } from "@/types";

export const divisions: Division[] = [
  {
    id: "div-phantom",
    slug: "phantom",
    name: "Phantom Division",
    emoji: "⚡",
    gender: "MEN",
    weightMin: null,
    weightMax: 65,
    accentColor: "#9333EA",
    description: "Lightning-fast technicians who control the edge of the circle with precision and speed.",
  },
  {
    id: "div-predator",
    slug: "predator",
    name: "Predator Division",
    emoji: "🐺",
    gender: "MEN",
    weightMin: 65,
    weightMax: 78,
    accentColor: "#C0C0C0",
    description: "Relentless hunters who stalk the perimeter and strike when opponents lose position.",
  },
  {
    id: "div-titan",
    slug: "titan",
    name: "Titan Division",
    emoji: "🦁",
    gender: "MEN",
    weightMin: 78,
    weightMax: 92,
    accentColor: "#2563EB",
    description: "Power athletes who dominate the center and bulldoze opponents past the boundary.",
  },
  {
    id: "div-gladiator",
    slug: "gladiator",
    name: "Gladiator Division",
    emoji: "🛡",
    gender: "MEN",
    weightMin: 92,
    weightMax: 110,
    accentColor: "#C1121F",
    description: "Heavyweight warriors built for collision, clinch warfare, and devastating throws.",
  },
  {
    id: "div-king",
    slug: "king",
    name: "King Division",
    emoji: "👑",
    gender: "MEN",
    weightMin: 110,
    weightMax: null,
    accentColor: "#D4AF37",
    description: "The ultimate weight class. Only the strongest earn the right to wear the gold.",
  },
  {
    id: "div-valkyrie",
    slug: "valkyrie",
    name: "Valkyrie Division",
    emoji: "🦅",
    gender: "WOMEN",
    weightMin: null,
    weightMax: 60,
    accentColor: "#EC4899",
    description: "Elite flyweights with explosive movement and surgical circle control.",
  },
  {
    id: "div-phoenix",
    slug: "phoenix",
    name: "Phoenix Division",
    emoji: "🔥",
    gender: "WOMEN",
    weightMin: 60,
    weightMax: 75,
    accentColor: "#F97316",
    description: "Dynamic strikers and grapplers who rise through the rankings with fire and fury.",
  },
  {
    id: "div-queen",
    slug: "queen",
    name: "Queen Division",
    emoji: "👑",
    gender: "WOMEN",
    weightMin: 75,
    weightMax: null,
    accentColor: "#E8D5B7",
    description: "The throne division. Heavy hitters who command the circle with absolute authority.",
  },
];

export function getDivisionBySlug(slug: string): Division | undefined {
  return divisions.find((d) => d.slug === slug);
}

export function getDivisionById(id: string): Division | undefined {
  return divisions.find((d) => d.id === id);
}
