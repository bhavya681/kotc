import Link from "next/link";
import { BRAND, FOOTER_LINKS } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";
import { BrandLogo } from "@/components/brand/brand-logo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-4">
              <BrandLogo size="md" />
              <div>
                <p className="font-display text-3xl tracking-widest text-foreground">{BRAND.name}</p>
                <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground">
                  {BRAND.fullName}
                </p>
              </div>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {BRAND.tagline} Own the circle. Become the king.
            </p>
          </div>

          <FooterColumn title="Organization" links={FOOTER_LINKS.organization} />
          <FooterColumn title="Media" links={FOOTER_LINKS.media} />
          <FooterColumn title="Compete" links={FOOTER_LINKS.compete} />
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/store" className="text-xs uppercase tracking-wider text-muted-foreground hover:text-gold">
              Store
            </Link>
            <Link href="/tickets" className="text-xs uppercase tracking-wider text-muted-foreground hover:text-gold">
              Tickets
            </Link>
            <Link href="/contact" className="text-xs uppercase tracking-wider text-muted-foreground hover:text-gold">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-sm tracking-widest text-foreground">{title}</h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
