import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@/shared/lib/utils";


function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#0F172A] transition-colors outline-none placeholder:text-slate-400 focus:border-[#0F766E] dark:border-slate-800 dark:bg-[#0D1320] dark:text-[#F8FAFC] dark:placeholder:text-slate-500 dark:focus:border-[#2DD4BF] disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input };
