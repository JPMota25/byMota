import type { ReactNode } from 'react'

/** Vertical timeline; use `TimelineItem` as children. */
export function Timeline({ children }: { children: ReactNode }) {
  return <ol className="m-0 flex list-none flex-col gap-10 p-0">{children}</ol>
}
