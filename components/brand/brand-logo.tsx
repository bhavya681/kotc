import Image from "next/image";
import { BRAND_ASSETS } from "@/lib/brand-assets";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  priority?: boolean;
};

const sizes = {
  sm: { width: 48, height: 48, className: "h-10 w-10" },
  md: { width: 80, height: 80, className: "h-14 w-14" },
  lg: { width: 160, height: 160, className: "h-28 w-28" },
  xl: { width: 280, height: 280, className: "h-40 w-40 md:h-52 md:w-52" },
};

export function BrandLogo({ className, size = "sm", priority }: BrandLogoProps) {
  const s = sizes[size];
  return (
    <Image
      src={BRAND_ASSETS.logo}
      alt="KOTC — King of the Circle"
      width={s.width}
      height={s.height}
      priority={priority}
      className={cn("object-contain", s.className, className)}
    />
  );
}
