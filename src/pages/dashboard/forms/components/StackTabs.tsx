import { useId, useRef, useState, type KeyboardEvent } from 'react'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ChipList } from '../../../../shared/components/ChipList'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { skillGroups } from '../data'

const rowLabelClass =
  'font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-muted md:w-[120px] md:shrink-0'

/** Stack grouped by area: pill tabs and a panel with core and secondary tools. */
export function StackTabs() {
  const { t, l } = useLocale()
  const [selected, setSelected] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const group = skillGroups[selected]

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (selected + step + skillGroups.length) % skillGroups.length
    setSelected(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <Box>
      <Stack direction="row" role="tablist" aria-label={t.dashboard.stackTitle} className="flex-wrap gap-2">
        {skillGroups.map((item, index) => {
          const isSelected = index === selected
          return (
            <ButtonBase
              key={item.id}
              ref={(element: HTMLButtonElement | null) => {
                tabRefs.current[index] = element
              }}
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={handleKeyDown}
              className={`h-11 flex-1 whitespace-nowrap rounded-full border px-2 text-sm font-medium transition-colors duration-150 md:h-10 md:flex-none md:px-4 ${
                isSelected ? 'border-line-strong bg-surface-2 text-fg' : 'border-line text-muted hover:text-fg'
              }`}
            >
              {l(item.title)}
            </ButtonBase>
          )
        })}
      </Stack>

      <Stack
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${group.id}`}
        className="mt-4 gap-3 rounded-2xl border border-line bg-surface p-5 md:mt-6 md:gap-6 md:p-7"
      >
        <Stack className="gap-3 md:flex-row md:items-baseline md:gap-6">
          <Typography component="span" className={rowLabelClass}>
            {t.dashboard.stackCore}
          </Typography>
          <ChipList items={group.core} tone="primary" label={t.dashboard.stackCore} />
        </Stack>
        <Box className="my-2 h-px bg-line md:my-0" />
        <Stack className="gap-3 md:flex-row md:items-baseline md:gap-6">
          <Typography component="span" className={rowLabelClass}>
            {t.dashboard.stackOther}
          </Typography>
          <ChipList
            items={group.other.map((item) => (typeof item === 'string' ? item : l(item)))}
            tone="outline"
            label={t.dashboard.stackOther}
          />
        </Stack>
      </Stack>
    </Box>
  )
}