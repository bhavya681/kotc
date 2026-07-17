"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { BRAND } from "@/lib/constants";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-logo", { opacity: 0, scale: 0.9, duration: 1.4, ease: "power3.out" });
      gsap.from(".hero-tagline", { opacity: 0, y: 30, duration: 1, delay: 0.4, ease: "power3.out" });
      gsap.from(".hero-cta", { opacity: 0, y: 20, duration: 0.8, delay: 0.7, stagger: 0.15, ease: "power3.out" });
      gsap.to(".hero-bg", { scale: 1.08, duration: 20, ease: "none", repeat: -1, yoyo: true });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative flex min-h-[92vh] items-end overflow-hidden sm:items-center">
      <div className="absolute inset-0 bg-background">
        <Image
          src={BRAND_ASSETS.arena}
          alt="KOTC Arena — Built for Legends"
          fill
          priority
          sizes="100vw"
          className="hero-bg object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 lg:px-8">
        <div className="hero-logo mb-6">
          <BrandLogo size="xl" priority />
        </div>
        <p className="hero-tagline mt-2 max-w-lg font-display text-2xl tracking-[0.15em] text-foreground md:text-4xl">
          {BRAND.tagline}
        </p>
        <div className="hero-cta mt-10 flex flex-wrap gap-4">
          <Link href="/events">
            <Button size="lg">Watch Events</Button>
          </Link>
          <Link href="/roster">
            <Button variant="outline" size="lg">Explore Fighters</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
