import Stack from '@mui/material/Stack'

export type ChipTone ='primary' | 'outline' | 'muted'
export type ChipSize = 'sm' | 'md'

export type ChipListItem = string | { label: string; tone?: ChipTone }

interface ChipListProps {
  items: ChipListItem[]
  /** Tone for items that do not set their own. */
  tone?: ChipTone
  /** `md` for the stack panel, `sm` for tags on cards. */
  size?: ChipSize
  /** Accessible name of the list (e.g. "Tecnologias"). */
  label?: string
  /** Outer spacing only (e.g. `mt-3`). */
  className?: string
}

const tones: Record<ChipTone, string> = {
  primary: 'bg-primary-soft font-medium text-primary',
  outline: 'border border-line-strong text-fg',
  muted: 'border border-line-strong text-muted',
}

const sizes: Record<ChipSize, string> = {
  md: 'h-8 rounded-lg px-2.5 text-xs md:h-[34px] md:px-3 md:text-[13px]',
  sm: 'h-7 rounded-md px-2.5 text-xs',
}

/** Wrapping row of mono tags (skills, stack, technologies). */
export function ChipList({ items, tone = 'outline', size = 'md', label, className = '' }: ChipListProps) {
  return (
    <Stack
      component="ul"
      direction="row"
      aria-label={label}
      className={`m-0 list-none flex-wrap gap-2 p-0 ${className}`}
    >
      {items.map((item) => {
        const { label: text, tone: itemTone = tone } = typeof item === 'string' ? { label: item } : item
        return (
          <Stack
            component="li"
            direction="row"
            key={text}
            data-tone={itemTone}
            className={`items-center font-mono ${sizes[size]} ${tones[itemTone]}`}
          >
            {text}
          </Stack>
        )
      })}
    </Stack>
  )
}
