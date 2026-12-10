import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

type SplitTextMode = "words" | "lines"

interface SplitTextProps extends Omit<ComponentProps<"span">, "children"> {
  children: string
  mode?: SplitTextMode
}

/** Reveals text by word or line while exposing one complete accessible label. */
export function SplitText({
  children,
  className,
  mode = "words",
  ...props
}: SplitTextProps) {
  const parts =
    mode === "words" ? (children.match(/\S+|\s+/g) ?? []) : children.split("\n")

  return (
    <span
      {...props}
      aria-label={children}
      className={cn("split-text", className)}
    >
      {mode === "words"
        ? parts.map((part, index) =>
            /^\s+$/.test(part) ? (
              <span aria-hidden="true" key={`space-${index}`}>
                {part}
              </span>
            ) : (
              <span
                aria-hidden="true"
                className="split-word-mask"
                key={`${part}-${index}`}
              >
                <span
                  className="split-word"
                  style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
                >
                  {part}
                </span>
              </span>
            )
          )
        : parts.map((part, index) => (
            <span
              aria-hidden="true"
              className="split-line-mask"
              key={`line-${index}`}
            >
              <span
                className="split-line"
                style={{ animationDelay: `${Math.min(index, 12) * 90}ms` }}
              >
                {part}
              </span>
            </span>
          ))}
    </span>
  )
}
