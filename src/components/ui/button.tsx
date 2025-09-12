import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-wave hover:shadow-ocean",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-border bg-transparent hover:bg-primary/5 hover:border-primary/30",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-calm",
        ghost: "hover:bg-accent/50 hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // MindWave Ocean Theme Variants
        ocean: "bg-gradient-ocean text-primary-foreground hover:shadow-ocean shadow-wave transform hover:scale-[1.02]",
        wave: "bg-ocean-light/20 text-ocean-deep border border-ocean-light/30 hover:bg-ocean-light/30 backdrop-blur-sm",
        teal: "bg-teal-medium text-accent-foreground hover:bg-teal-deep shadow-calm hover:shadow-wave",
        beach: "bg-gradient-beach text-secondary-foreground hover:bg-sand-warm shadow-calm",
        calm: "bg-foam/50 text-foreground border border-ocean-light/20 hover:bg-ocean-light/10 backdrop-blur-sm",
        hero: "bg-gradient-hero text-primary-foreground hover:shadow-ocean shadow-wave transform hover:scale-[1.05] hover:-translate-y-1",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
