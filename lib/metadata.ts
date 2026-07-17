import type { Metadata } from "next";
import { BRAND } from "./constants";
import { BRAND_ASSETS } from "./brand-assets";

type PageMeta = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
};

export function createMetadata({
  title,
  description = BRAND.description,
  path = "",
  image = BRAND_ASSETS.logo,
}: PageMeta = {}): Metadata {
  const pageTitle = title ? `${title} | ${BRAND.fullName}` : `${BRAND.fullName} — ${BRAND.tagline}`;
  const url = `https://kingofthecircle.com${path}`;

  return {
    title: pageTitle,
    description,
    metadataBase: new URL("https://kingofthecircle.com"),
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: BRAND.fullName,
      images: [{ url: image, width: 1200, height: 630, alt: BRAND.fullName }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}
