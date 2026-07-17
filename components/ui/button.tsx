import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 disabled:pointer-events-none disabled:opacity-50 uppercase tracking-wider text-sm",
  {
    variants: {
      variant: {
        default: "bg-gold text-background hover:bg-[#e0c04a] hover:shadow-[0_0_30px_-5px_rgba(212,175,55,0.5)]",
        destructive: "bg-red text-white hover:bg-red/90",
        outline: "border border-border bg-transparent hover:border-gold hover:text-gold hover:shadow-[0_0_24px_-8px_rgba(212,175,55,0.4)]",
        secondary: "bg-surface text-foreground border border-border hover:border-gold/50",
        ghost: "hover:bg-surface hover:text-gold",
        link: "text-gold underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-10 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
