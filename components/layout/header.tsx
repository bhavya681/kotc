"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand/brand-logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <BrandLogo size="sm" priority />
          <div className="hidden sm:block">
            <p className="font-display text-xl leading-none tracking-widest text-foreground">{BRAND.name}</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">King of the Circle</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 text-xs font-medium uppercase tracking-wider transition-colors hover:text-gold",
                pathname === link.href || pathname.startsWith(`${link.href}/`)
                  ? "text-gold"
                  : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/tickets">
            <Button variant="outline" size="sm">Tickets</Button>
          </Link>
          <Link href="/events">
            <Button size="sm">Watch Events</Button>
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "px-3 py-3 text-sm font-medium uppercase tracking-wider",
                  pathname === link.href ? "text-gold" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              <Link href="/tickets" onClick={() => setOpen(false)}>
                <Button variant="outline" className="w-full">Tickets</Button>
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
