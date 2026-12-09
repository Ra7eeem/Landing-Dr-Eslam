import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@/shared/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-[52px] w-full min-w-0 rounded-xl border-[1.5px] border-[#081554] bg-white px-4 py-2 text-[15px] text-[#081554] transition-colors outline-none placeholder:text-[#565D7D]/70 focus:border-[#0B3BDB] focus:ring-2 focus:ring-[#0B3BDB]/15 dark:border-[#F5F4EE]/25 dark:bg-[#050B2E] dark:text-[#F5F4EE] dark:placeholder:text-[#A7ABB5]/70 dark:focus:border-[#D8BD4E] dark:focus:ring-[#D8BD4E]/20 disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Input };
