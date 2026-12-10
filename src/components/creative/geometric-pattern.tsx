import { useId } from "react"

interface GeometricPatternProps {
  className?: string
}

/** Renders a lightweight repeating eight-fold geometric tile. */
export function GeometricPattern({ className }: GeometricPatternProps) {
  const patternId = useId().replace(/:/g, "")

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 64 64"
    >
      <defs>
        <pattern
          height="64"
          id={patternId}
          patternUnits="userSpaceOnUse"
          width="64"
        >
          <path
            d="M32 4 38 14 48 20 38 26 32 36 26 26 16 20 26 14 32 4Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <path
            d="M0 20h16m32 0h16M32 0v4m0 32v28"
            stroke="currentColor"
            strokeOpacity=".6"
            strokeWidth=".6"
          />
          <circle
            cx="32"
            cy="20"
            r="2"
            stroke="currentColor"
            strokeWidth=".6"
          />
        </pattern>
      </defs>
      <rect fill={`url(#${patternId})`} height="64" width="64" />
    </svg>
  )
}
