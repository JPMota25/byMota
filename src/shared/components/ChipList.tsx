import Chip from '@mui/material/Chip'

export type ChipTone = 'default' | 'muted' | 'primary'

export type ChipListItem = string | { label: string; tone?: ChipTone }

interface ChipListProps {
  items: ChipListItem[]
  /** Tone for items that do not set their own. */
  tone?: ChipTone
  /** Monospace, smaller text (tags, tech names). */
  isMono?: boolean
  /** Outer spacing only (e.g. `mt-3`). */
  className?: string
}

const tones: Record<ChipTone, { variant: 'outlined' | 'filled'; className: string }> = {
  default: { variant: 'outlined', className: 'border-line text-fg' },
  muted: { variant: 'outlined', className: 'border-line text-muted' },
  primary: { variant: 'filled', className: 'bg-primary/15 font-medium text-primary' },
}

/** Wrapping row of chips (tags, skills, stack). */
export function ChipList({ items, tone = 'default', isMono = false, className = '' }: ChipListProps) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => {
        const { label, tone: itemTone = tone } = typeof item === 'string' ? { label: item } : item
        const style = tones[itemTone]
        return (
          <Chip
            key={label}
            label={label}
            variant={style.variant}
            className={`${style.className} ${isMono ? 'font-mono text-xs' : ''}`}
          />
        )
      })}
    </div>
  )
}
