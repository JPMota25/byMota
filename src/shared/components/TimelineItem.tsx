import type { ReactNode } from 'react'

interface TimelineItemProps {
  /** Primary-colored dot (e.g. current position). */
  isHighlighted?: boolean
  children: ReactNode
}

/** Timeline entry with a dot on the line. */
export function TimelineItem({ isHighlighted = false, children }: TimelineItemProps) {
  return (
    <li className="relative pb-6 pl-6 last:pb-0">
      <span
        data-highlighted={isHighlighted}
        className={`absolute -left-[5px] top-1.5 size-2.5 rounded-full ring-4 ring-surface ${
          isHighlighted ? 'bg-primary' : 'bg-muted'
        }`}
      />
      {children}
    </li>
  )
}
