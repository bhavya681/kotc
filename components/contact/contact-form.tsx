"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-gold/30 bg-surface p-8 text-center">
        <p className="font-display text-2xl tracking-widest text-gold">Message Sent</p>
        <p className="mt-2 text-sm text-muted-foreground">We&apos;ll be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" className="mt-2" {...register("name")} />
        {errors.name && <p className="mt-1 text-xs text-red">{errors.name.message}</p>}
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" className="mt-2" {...register("email")} />
        {errors.email && <p className="mt-1 text-xs text-red">{errors.email.message}</p>}
      </div>
      <div>
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" className="mt-2" {...register("subject")} />
        {errors.subject && <p className="mt-1 text-xs text-red">{errors.subject.message}</p>}
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <textarea
          id="message"
          rows={5}
          className="mt-2 flex w-full rounded-sm border border-border bg-surface px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-xs text-red">{errors.message.message}</p>}
      </div>
      <Button type="submit" size="lg">Send Message</Button>
    </form>
  );
}
