import Link from "next/link";
import { BRAND, FOOTER_LINKS } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";
import { BrandLogo } from "@/components/brand/brand-logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
        <div className="mb-16 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <Link href="/" className="inline-flex items-center gap-5">
              <BrandLogo size="lg" />
              <div>
                <p className="font-display text-5xl tracking-[0.18em] text-foreground md:text-6xl">
                  {BRAND.name}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.35em] text-muted-foreground">
                  {BRAND.fullName}
                </p>
              </div>
            </Link>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              {BRAND.tagline}
              <br />
              Own the circle. Become the king.
            </p>
          </div>

          <div className="w-full max-w-md">
            <p className="font-display text-xl tracking-[0.15em] text-foreground">Stay Inside the Circle</p>
            <p className="mt-2 text-xs text-muted-foreground">Event alerts. Fight cards. Exclusive drops.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <FooterColumn title="Organization" links={FOOTER_LINKS.organization} />
          <FooterColumn title="Media" links={FOOTER_LINKS.media} />
          <FooterColumn title="Compete" links={FOOTER_LINKS.compete} />
          <FooterColumn title="Shop" links={FOOTER_LINKS.shop} />
        </div>

        <Separator className="my-14" />

        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-xs tracking-wide text-muted-foreground">
            &copy; {new Date().getFullYear()} {BRAND.fullName}. All rights reserved.
          </p>
          <p className="font-display text-sm tracking-[0.3em] text-red">One Circle. One Rule. One King.</p>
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
      <h3 className="mb-5 font-display text-lg tracking-[0.2em] text-foreground">{title}</h3>
      <ul className="space-y-3">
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
