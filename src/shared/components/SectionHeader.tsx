import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

export type SectionHeaderVariant = 'section' | 'page' | 'split'

interface SectionHeaderProps {
  /** Small mono label above the title (`01 · Arquitetura`). */
  kicker: string
  title: ReactNode
  description?: string
  /** Heading id, for `aria-labelledby` on the section. */
  titleId?: string
  /**
   * - `section`: h2, text stacked under the title.
   * - `split`: h2, description pushed to the right on wide screens.
   * - `page`: h1 for the top of a page (Labs), with a larger lead.
   */
  variant?: SectionHeaderVariant
}

const variants: Record<
  SectionHeaderVariant,
  { heading: 'h1' | 'h2'; title: string; wrap: string; description: string }
> = {
  section: {
    heading: 'h2',
    title: 'max-w-[720px] text-[30px] leading-[34px] tracking-[-0.035em] md:text-[44px] md:leading-[50px]',
    wrap: 'mt-3 md:mt-4',
    description: 'mt-3 max-w-[540px] text-[15px] leading-6 md:mt-4 md:text-base md:leading-[26px]',
  },
  split: {
    heading: 'h2',
    title: 'max-w-[640px] text-[30px] leading-[34px] tracking-[-0.035em] md:text-[44px] md:leading-[50px]',
    wrap: 'mt-3 flex flex-wrap items-end justify-between gap-x-12 gap-y-3 md:mt-4',
    description: 'max-w-[460px] text-[15px] leading-6 md:text-base md:leading-[26px]',
  },
  page: {
    heading: 'h1',
    title: 'max-w-[760px] text-[34px] leading-[38px] tracking-[-0.045em] md:text-[56px] md:leading-[60px]',
    wrap: 'mt-3 md:mt-4',
    description: 'mt-3 max-w-[600px] text-[15px] leading-6 md:mt-5 md:text-lg md:leading-7',
  },
}

/** Kicker + title (+ description) that opens a section or a page. */
export function SectionHeader({ kicker, title, description, titleId, variant = 'section' }: SectionHeaderProps) {
  const style = variants[variant]

  return (
    <Box className="reveal">
      <Typography component="p" className="font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-primary md:text-xs">
        {kicker}
      </Typography>
      <Box className={style.wrap}>
        <Typography component={style.heading} id={titleId} className={`font-semibold text-fg ${style.title}`}>
          {title}
        </Typography>
        {description && (
          <Typography component="p" className={`text-muted ${style.description}`}>
            {description}
          </Typography>
        )}
      </Box>
    </Box>
  )
}
