import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

export function pageMetadata(title: string, description?: string, path?: string): Metadata {
  return createMetadata({ title, description, path });
}

export { createMetadata };
