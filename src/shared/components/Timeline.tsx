import type { ReactNode } from 'react'
import Stack from '@mui/material/Stack'

/** Vertical timeline; use `TimelineItem` as children. */
export function Timeline({ children }: { children: ReactNode }) {
  return (
    <Stack component="ol" className="m-0 list-none gap-10 p-0">
      {children}
    </Stack>
  )
}