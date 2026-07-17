import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <BrandLogo size="lg" />
      <p className="mt-8 font-display text-8xl tracking-widest text-gold/30">404</p>
      <h1 className="mt-4 font-display text-3xl tracking-widest text-foreground">Outside the Circle</h1>
      <p className="mt-4 max-w-md text-muted-foreground">This page doesn&apos;t exist. You&apos;ve been pushed out of bounds.</p>
      <Link href="/" className="mt-8">
        <Button>Return Home</Button>
      </Link>
    </section>
  );
}
