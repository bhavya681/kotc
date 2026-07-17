import type { Metadata } from "next";
import { PageHero } from "@/components/shared/section-header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("Careers", "Join the King of the Circle team.", "/careers");

const openings = [
  { title: "Event Production Coordinator", location: "Las Vegas, NV", type: "Full-time" },
  { title: "Broadcast Engineer", location: "Remote / Las Vegas", type: "Full-time" },
  { title: "Athlete Relations Manager", location: "Las Vegas, NV", type: "Full-time" },
  { title: "Digital Content Producer", location: "Remote", type: "Contract" },
];

export default function CareersPage() {
  return (
    <>
      <PageHero title="Careers" subtitle="Build the future of combat sports with us." />
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <div className="space-y-4">
            {openings.map((job) => (
              <div key={job.title} className="border border-border bg-surface p-6">
                <h2 className="font-display text-xl tracking-wider text-foreground">{job.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{job.location} · {job.type}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            To apply, send your resume and cover letter via the contact page with the position title in the subject.
          </p>
        </div>
      </section>
    </>
  );
}
