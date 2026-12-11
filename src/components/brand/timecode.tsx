"use client"

import { useEffect, useState } from "react"

function getTimecode() {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date())
}

export function Timecode({ label = "Current time" }: { label?: string }) {
  const [timecode, setTimecode] = useState("00:00:00")

  useEffect(() => {
    const timer = window.setInterval(() => setTimecode(getTimecode()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <span aria-label={label} className="font-mono tabular-nums">
      {timecode}
    </span>
  )
}
