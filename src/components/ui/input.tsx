import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-13 w-full min-w-0 rounded-lg border-2 border-ink/60 bg-white px-4 text-lg text-ink aria-invalid:border-error",
        className
      )}
      {...props}
    />
  )
}

export { Input }
