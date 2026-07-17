import type { Metadata } from "next";
import { RulesContent } from "@/components/rules/rules-content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Rules",
  "Learn how King of the Circle works — push-out victories, KO/TKO, ground resets, and legal techniques.",
  "/rules"
);

export default function RulesPage() {
  return <RulesContent />;
}
