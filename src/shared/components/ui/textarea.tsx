import * as React from "react";

import { cn } from "@/shared/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-24 w-full resize-none rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 py-3 text-base text-slate-900 transition-all outline-none placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:ring-4 focus:ring-[#0D9488]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
