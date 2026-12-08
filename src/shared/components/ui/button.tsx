import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/shared/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all duration-200 outline-none select-none cursor-pointer focus-visible:ring-3 focus-visible:ring-teal-500/30 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#0B2545] via-[#133B6E] to-[#0D9488] text-white shadow-lg shadow-[#0B2545]/20 hover:shadow-xl hover:shadow-[#0D9488]/25 hover:brightness-105",
        gold:
          "bg-gradient-to-r from-[#C89D54] to-[#E2B86B] text-[#081A33] shadow-lg shadow-[#C89D54]/25 hover:brightness-105",
        whatsapp:
          "bg-[#16A34A] text-white shadow-lg shadow-emerald-600/20 hover:bg-[#15803D]",
        outline:
          "border-slate-200 bg-white/80 text-slate-800 backdrop-blur-sm hover:border-[#0D9488]/40 hover:bg-teal-50/50 hover:text-[#0B2545]",
        ghost:
          "text-slate-700 hover:bg-slate-100/80 hover:text-[#0B2545]",
      },
      size: {
        default: "h-11 gap-2 px-5",
        sm: "h-9 gap-1.5 px-4 text-xs",
        lg: "h-13 gap-2.5 px-7 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
