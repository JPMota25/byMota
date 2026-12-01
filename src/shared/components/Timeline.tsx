import type { ReactNode } from 'react'

/** Vertical timeline; use `TimelineItem` as children. */
export function Timeline({ children }: { children: ReactNode }) {
  return <ol className="relative ml-1.5 border-l border-line">{children}</ol>
}
