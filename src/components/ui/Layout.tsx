import * as React from "react"
import { cn } from "../../lib/utils"

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  as?: React.ElementType;
  children?: React.ReactNode;
}

export function Container({ className, as: Component = "div", ...props }: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  )
}

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  cols?: 1 | 2 | 3 | 4 | 12;
  gap?: "sm" | "md" | "lg" | "xl";
  children?: React.ReactNode;
}

export function Grid({ className, cols = 1, gap = "lg", ...props }: GridProps) {
  const colsClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    12: "grid-cols-1 lg:grid-cols-12",
  }

  const gapClass = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
    xl: "gap-12",
  }

  return (
    <div
      className={cn("grid", colsClass[cols], gapClass[gap], className)}
      {...props}
    />
  )
}
