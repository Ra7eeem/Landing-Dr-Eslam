import * as React from "react";

import { cn } from "@/shared/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-24 w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] transition-colors outline-none placeholder:text-slate-400 focus:border-[#0F766E] dark:border-slate-800 dark:bg-[#0D1320] dark:text-[#F8FAFC] dark:placeholder:text-slate-500 dark:focus:border-[#2DD4BF] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
