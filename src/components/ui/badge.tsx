import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "plasmo-inline-flex plasmo-items-center plasmo-rounded-full plasmo-border plasmo-px-2.5 plasmo-py-0.5 plasmo-text-xs plasmo-font-semibold plasmo-transition-colors focus:plasmo-outline-none focus:plasmo-ring-2 focus:plasmo-ring-ring focus:plasmo-ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "plasmo-border-transparent plasmo-bg-primary plasmo-text-primary-foreground hover:plasmo-bg-primary/80",
        secondary:
          "plasmo-border-transparent plasmo-bg-secondary plasmo-text-secondary-foreground hover:plasmo-bg-secondary/80",
        destructive:
          "plasmo-border-transparent plasmo-bg-destructive plasmo-text-destructive-foreground hover:plasmo-bg-destructive/80",
        outline: "plasmo-text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }