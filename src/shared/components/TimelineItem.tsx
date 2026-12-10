import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'

interface TimelineItemProps {
  /** Amber haloed dot (e.g. current position); muted otherwise. */
  isHighlighted?: boolean
  children: ReactNode
}

/** Timeline entry: a dot with a fading rail on the left, content on the right. */
export function TimelineItem({ isHighlighted = false, children }: TimelineItemProps) {
  return (
    <Stack component="li" direction="row" className="gap-4 md:gap-6">
      <Stack aria-hidden="true" className="items-center pt-1.5 md:pt-2">
        <Box
          component="span"
          data-highlighted={isHighlighted}
          className={`size-3 rounded-full ${isHighlighted ? 'bg-primary ring-[5px] ring-primary-soft' : 'bg-muted'}`}
        />
        <Box component="span" className="mt-3 w-px flex-1 bg-linear-to-b from-line-strong to-transparent" />
      </Stack>
      <Box className="min-w-0 flex-1 pb-2">{children}</Box>
    </Stack>
  )
}