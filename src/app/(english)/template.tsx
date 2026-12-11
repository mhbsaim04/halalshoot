import type { ReactNode } from "react"

export default function EnglishTemplate({ children }: { children: ReactNode }) {
  return <div className="page-transition">{children}</div>
}
