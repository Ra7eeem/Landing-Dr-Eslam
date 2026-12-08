import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@/shared/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 py-2 text-base text-slate-900 transition-all outline-none placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:ring-4 focus:ring-[#0D9488]/15 disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input };
