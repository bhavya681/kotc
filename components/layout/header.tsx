"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand/brand-logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open || !isHome
          ? "glass border-b border-border/60 bg-background/85"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <BrandLogo size="sm" priority />
          <div className="hidden sm:block">
            <p className="font-display text-xl leading-none tracking-[0.2em] text-foreground md:text-2xl">
              {BRAND.name}
            </p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
              King of the Circle
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                data-active={active}
                className={cn(
                  "nav-link px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em]",
                  active ? "text-gold" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/tickets">
            <Button variant="outline" size="sm" className="tracking-[0.15em]">
              Tickets
            </Button>
          </Link>
          <Link href="/events">
            <Button size="sm" className="tracking-[0.15em]">
              Watch Events
            </Button>
          </Link>
        </div>

        <button
          type="button"
          className="text-foreground xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="max-h-[80vh] overflow-y-auto border-t border-border bg-background/95 px-4 py-6 backdrop-blur-xl xl:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "px-3 py-3.5 text-sm font-medium uppercase tracking-[0.2em]",
                  pathname === link.href ? "text-gold" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
              <Link href="/tickets" onClick={() => setOpen(false)}>
                <Button variant="outline" className="w-full">
                  Tickets
                </Button>
              </Link>
              <Link href="/events" onClick={() => setOpen(false)}>
                <Button className="w-full">Watch Events</Button>
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
