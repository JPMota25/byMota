import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { ChipList } from '../../../../shared/components/ChipList'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { skillGroups } from '../data'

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
    <div>
      <div
        role="tablist"
        aria-label={t.dashboard.stackTitle}
        className="flex flex-wrap gap-2"
      >
        {skillGroups.map((item, index) => {
          const isSelected = index === selected
          return (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={handleKeyDown}
              className={`h-11 flex-1 cursor-pointer whitespace-nowrap rounded-full border px-2 text-sm md:flex-none md:px-4 font-medium transition-colors duration-150 md:h-10 ${
                isSelected ? 'border-line-strong bg-surface-2 text-fg' : 'border-line text-muted hover:text-fg'
              }`}
            >
              {l(item.title)}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${group.id}`}
        className="mt-4 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 md:mt-6 md:gap-6 md:p-7"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-6">
          <span className="font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-muted md:w-[120px] md:shrink-0">
            {t.dashboard.stackCore}
          </span>
          <ChipList items={group.core} tone="primary" label={t.dashboard.stackCore} />
        </div>
        <div className="my-2 h-px bg-line md:my-0" />
        <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:gap-6">
          <span className="font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-muted md:w-[120px] md:shrink-0">
            {t.dashboard.stackOther}
          </span>
          <ChipList
            items={group.other.map((item) => (typeof item === 'string' ? item : l(item)))}
            tone="outline"
            label={t.dashboard.stackOther}
          />
        </div>
      </div>
    </div>
  )
}
