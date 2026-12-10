import type { ReactNode } from 'react'

interface TimelineItemProps {
  /** Amber haloed dot (e.g. current position); muted otherwise. */
  isHighlighted?: boolean
  children: ReactNode
}

/** Timeline entry: a dot with a fading rail on the left, content on the right. */
export function TimelineItem({ isHighlighted = false, children }: TimelineItemProps) {
  return (
    <li className="flex gap-4 md:gap-6">
      <div aria-hidden="true" className="flex flex-col items-center pt-1.5 md:pt-2">
        <span
          data-highlighted={isHighlighted}
          className={`size-3 rounded-full ${isHighlighted ? 'bg-primary ring-[5px] ring-primary-soft' : 'bg-muted'}`}
        />
        <span className="mt-3 w-px flex-1 bg-linear-to-b from-line-strong to-transparent" />
      </div>
      <div className="min-w-0 flex-1 pb-2">{children}</div>
    </li>
  )
}
