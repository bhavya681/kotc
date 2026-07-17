"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [done, setDone] = useState(false);

  if (done) {
    return <p className="mt-4 text-sm text-gold">You&apos;re on the list.</p>;
  }

  return (
    <form
      className="mt-4 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <Input type="email" required placeholder="Email address" aria-label="Email for newsletter" className="h-12" />
      <Button type="submit" className="h-12 shrink-0 tracking-[0.12em]">
        Join
      </Button>
    </form>
  );
}
