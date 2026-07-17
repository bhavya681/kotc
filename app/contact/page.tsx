import type { Metadata } from "next";
import { PageHero } from "@/components/shared/section-header";
import { ContactForm } from "@/components/contact/contact-form";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Contact", "Get in touch with King of the Circle.", "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" subtitle="Questions, partnerships, media inquiries." />
      <section className="py-20">
        <div className="mx-auto max-w-xl px-4 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
