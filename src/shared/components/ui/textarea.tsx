import * as React from "react";

import { cn } from "@/shared/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-24 w-full resize-none rounded-xl border-[1.5px] border-[#081554] bg-white px-4 py-3 text-[15px] text-[#081554] transition-colors outline-none placeholder:text-[#565D7D]/70 focus:border-[#0B3BDB] focus:ring-2 focus:ring-[#0B3BDB]/15 dark:border-[#F5F4EE]/25 dark:bg-[#050B2E] dark:text-[#F5F4EE] dark:placeholder:text-[#A7ABB5]/70 dark:focus:border-[#D8BD4E] dark:focus:ring-[#D8BD4E]/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
