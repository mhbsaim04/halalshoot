import type { ReactNode } from "react"

export default function BengaliTemplate({ children }: { children: ReactNode }) {
  return <div className="page-transition">{children}</div>
}
