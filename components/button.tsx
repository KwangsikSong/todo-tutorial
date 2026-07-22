import * as React from "react"

import { cn } from "@/lib/utils"
import { Button as ShadcnButton, buttonVariants } from "@/components/ui/button"

const paddingBySize: Record<string, string> = {
  default: "px-4",
  xs: "px-3",
  sm: "px-3",
  lg: "px-5",
}

function Button({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof ShadcnButton>) {
  const paddingClassName = paddingBySize[size ?? "default"]

  return (
    <ShadcnButton
      size={size}
      className={cn(paddingClassName, className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
