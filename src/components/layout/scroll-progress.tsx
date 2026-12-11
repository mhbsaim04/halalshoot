"use client"

import { useEffect, useState, type CSSProperties } from "react"

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [footerVisible, setFooterVisible] = useState(false)
  const seconds = Math.round(progress * 99)
  const minutes = Math.floor(seconds / 60)
  const remainder = seconds % 60
  const style: CSSProperties & { "--scroll-progress": string } = {
    "--scroll-progress": `${progress * 100}%`,
  }

  useEffect(() => {
    let frame = 0

    function updateProgress() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight
        const footer = document.querySelector(".end-credits")
        const footerBounds = footer?.getBoundingClientRect()
        const nextProgress =
          scrollableHeight > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
            : 0

        setProgress(nextProgress)
        setFooterVisible(
          Boolean(
            footerBounds &&
            footerBounds.top < window.innerHeight &&
            footerBounds.bottom > 0
          )
        )
      })
    }

    updateProgress()
    window.addEventListener("scroll", updateProgress, { passive: true })
    window.addEventListener("resize", updateProgress)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", updateProgress)
      window.removeEventListener("resize", updateProgress)
    }
  }, [])

  return (
    <div aria-hidden="true" className="scroll-progress" style={style}>
      <div className="scroll-progress__track">
        <div className="scroll-progress__fill" />
      </div>
      {!footerVisible && (
        <span className="scroll-progress__timecode mono-label">
          00:{String(minutes).padStart(2, "0")}:
          {String(remainder).padStart(2, "0")}
        </span>
      )}
    </div>
  )
}
