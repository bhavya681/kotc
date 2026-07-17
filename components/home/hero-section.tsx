"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      gsap.set(".hero-bg", { scale: 1.12 });
      gsap.to(".hero-bg", { scale: 1, duration: 8, ease: "power1.out" });
      gsap.to(".hero-bg", {
        scale: 1.06,
        duration: 22,
        delay: 8,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });

      tl.from(".hero-eyebrow", { opacity: 0, y: 24, duration: 0.9 })
        .from(".hero-line", { opacity: 0, y: 50, duration: 1, stagger: 0.12 }, "-=0.4")
        .from(".hero-sub", { opacity: 0, y: 20, duration: 0.8 }, "-=0.4")
        .from(".hero-cta", { opacity: 0, y: 16, duration: 0.7, stagger: 0.12 }, "-=0.35")
        .from(".hero-scroll", { opacity: 0, duration: 0.8 }, "-=0.2");
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 sm:items-center sm:pb-0 sm:pt-0"
    >
      <div className="absolute inset-0 bg-background">
        <Image
          src={BRAND_ASSETS.arena}
          alt="KOTC Arena — Built for Legends"
          fill
          priority
          sizes="100vw"
          className="hero-bg object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/60" />
        <div className="spotlight absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-[100px]" />
        <div className="spotlight absolute bottom-0 right-0 h-80 w-80 rounded-full bg-red/15 blur-[120px]" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 lg:px-8">
        <p className="hero-eyebrow mb-6 text-[11px] font-medium uppercase tracking-[0.45em] text-gold">
          King of the Circle
        </p>
        <h1 className="display-hero font-display text-foreground">
          <span className="hero-line block">One Circle.</span>
          <span className="hero-line block">One Rule.</span>
          <span className="hero-line text-gradient-gold block">One King.</span>
        </h1>
        <p className="hero-sub mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base md:tracking-wide">
          The world&apos;s first professional Circle Combat Championship.
          Force your opponent outside the circle — or lose the fight.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link href="/events" className="hero-cta">
            <Button size="lg" className="min-w-[180px] tracking-[0.2em]">
              Watch Events
            </Button>
          </Link>
          <Link href="/roster" className="hero-cta">
            <Button variant="outline" size="lg" className="min-w-[180px] tracking-[0.2em]">
              Explore Roster
            </Button>
          </Link>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-[9px] uppercase tracking-[0.35em] text-muted-foreground">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
