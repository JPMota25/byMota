import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'

export type SectionVariant = 'screen' | 'hero' | 'plain' | 'page'

interface SectionProps {
  id?: string
  /** Id of the heading that names this section. */
  labelledBy?: string
  /**
   * - `screen`: at least one viewport tall on wide screens, content centered vertically.
   * - `hero`: fills the first screen below the top bar.
   * - `plain`: just the paddings.
   * - `page`: standalone page (Labs): fills the space between top bar and footer, tighter on mobile.
   */
  variant?: SectionVariant
  children: ReactNode
}

const variants: Record<SectionVariant, string> = {
  screen: 'py-[88px] md:py-28 lg:flex lg:min-h-dvh lg:flex-col lg:justify-center',
  hero: 'flex flex-col pb-14 pt-12 md:min-h-[calc(100dvh-64px)] md:py-12',
  plain: 'py-[88px] md:py-28',
  page: 'flex flex-1 flex-col py-6 md:py-28',
}

/** Page section: side paddings plus the 1216px content column. */
export function Section({ id, labelledBy, variant = 'screen', children }: SectionProps) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-16 px-5 md:px-8 ${variants[variant]}`}
    >
      <Stack className="mx-auto w-full max-w-[1216px] flex-1">{children}</Stack>
    </Box>
  )
}
