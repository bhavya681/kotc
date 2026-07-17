import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/data";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { ProductPlaceholder } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return pageMetadata("Product");
  return pageMetadata(product.name, product.description, `/store/${slug}`);
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const useGearImage = product.category === "FIGHT_KITS" || product.category === "APPAREL" || product.category === "GLOVES";

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <Link href="/store" className="text-xs uppercase tracking-wider text-gold hover:underline">← Back to Store</Link>
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div className="relative max-w-md overflow-hidden border border-border">
            {useGearImage ? (
              <div className="relative aspect-square">
                <Image
                  src={BRAND_ASSETS.gear}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
              </div>
            ) : (
              <ProductPlaceholder name={product.name} />
            )}
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category.replace("_", " ")}</p>
            <h1 className="mt-2 font-display text-4xl tracking-widest text-foreground">{product.name}</h1>
            <p className="mt-4 font-display text-3xl text-gold">${product.price.toFixed(2)}</p>
            <p className="mt-6 leading-relaxed text-muted-foreground">{product.description}</p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li>· Lightweight — Maximum Mobility</li>
              <li>· Breathable — Stay Cool</li>
              <li>· Moisture Wicking — Stay Dry</li>
              <li>· Flexible Fit — Move Freely</li>
              <li>· Premium Quality — Built to Last</li>
            </ul>
            <Button className="mt-8" size="lg">Add to Cart</Button>
            <p className="mt-4 text-xs text-muted-foreground">Checkout coming soon. This is a catalog preview.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
