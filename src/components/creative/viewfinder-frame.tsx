import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

interface ViewfinderFrameProps {
  children: ReactNode
  className?: string
  contentClassName?: string
  topLeft?: ReactNode
  topRight?: ReactNode
  bottomLeft?: ReactNode
  bottomRight?: ReactNode
  showRec?: boolean
}

/** Frames content with viewfinder corners, REC status, and label slots. */
export function ViewfinderFrame({
  children,
  className,
  contentClassName,
  topLeft,
  topRight,
  bottomLeft,
  bottomRight,
  showRec = true,
}: ViewfinderFrameProps) {
  return (
    <div className={cn("viewfinder-frame p-5 sm:p-8", className)}>
      <div aria-hidden="true" className="camera-frame viewfinder-corners" />
      <div className="viewfinder-meta mono-label text-ivory/70">
        <span>{topLeft}</span>
        {showRec && (
          <span className="viewfinder-rec">
            <span
              aria-hidden="true"
              className="rec-dot size-2 rounded-full bg-red-500"
            />
            REC
          </span>
        )}
        <span>{topRight}</span>
      </div>
      <div className={cn("relative py-8", contentClassName)}>{children}</div>
      <div className="viewfinder-meta mono-label text-ivory/50">
        <span>{bottomLeft}</span>
        <span>{bottomRight}</span>
      </div>
    </div>
  )
}
