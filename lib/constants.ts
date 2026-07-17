export const BRAND = {
  name: "KOTC",
  fullName: "King of the Circle",
  tagline: "One Circle. One Rule. One King.",
  description:
    "King of the Circle is a premium global combat sport where the objective is controlling the arena. Force your opponent outside the circle to win.",
} as const;

export const COLORS = {
  background: "#0A0A0A",
  surface: "#111111",
  border: "#232323",
  gold: "#D4AF37",
  white: "#F5F5F5",
  red: "#C1121F",
} as const;

export const NAV_LINKS = [
  { href: "/events", label: "Events" },
  { href: "/roster", label: "Roster" },
  { href: "/divisions", label: "Divisions" },
  { href: "/championships", label: "Championships" },
  { href: "/rules", label: "Rules" },
  { href: "/rankings", label: "Rankings" },
  { href: "/news", label: "News" },
  { href: "/highlights", label: "Highlights" },
  { href: "/store", label: "Store" },
] as const;

export const FOOTER_LINKS = {
  organization: [
    { href: "/about", label: "About" },
    { href: "/partners", label: "Partners" },
    { href: "/hall-of-fame", label: "Hall of Fame" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
  ],
  media: [
    { href: "/videos", label: "Videos" },
    { href: "/gallery", label: "Gallery" },
    { href: "/highlights", label: "Highlights" },
    { href: "/news", label: "News" },
  ],
  compete: [
    { href: "/divisions", label: "Divisions" },
    { href: "/rankings", label: "Rankings" },
    { href: "/championships", label: "Championships" },
    { href: "/rules", label: "Rules" },
  ],
  shop: [
    { href: "/store", label: "Store" },
    { href: "/tickets", label: "Tickets" },
  ],
} as const;
