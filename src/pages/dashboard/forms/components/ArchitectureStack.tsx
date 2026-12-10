import { Icon } from '../../../../shared/components/Icon'
import { StatusDot } from '../../../../shared/components/StatusDot'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { architecture } from '../data'
import type { ArchLayerId, ArchNode } from '../types'

/** How each lane lays out its nodes on narrow screens. */
const laneLayouts: Record<ArchLayerId, { list: string; isTile: boolean }> = {
  devices: { list: 'grid grid-cols-3 gap-3', isTile: true },
  services: { list: 'flex flex-col gap-3', isTile: false },
  messaging: { list: 'grid grid-cols-2 gap-3', isTile: false },
  data: { list: 'flex flex-col', isTile: false },
}

function DownArrow() {
  return (
    <svg aria-hidden="true" width="12" height="32" viewBox="0 0 12 32" className="mx-auto block text-arrow">
      <path d="M6 1V25" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
      <path d="M2 23L6 31L10 23Z" fill="currentColor" />
    </svg>
  )
}

function StackNode({ node, isTile }: { node: ArchNode; isTile: boolean }) {
  const { l } = useLocale()
  const border = node.isEntry ? 'border-primary' : 'border-line-strong'

  if (isTile) {
    return (
      <li
        className={`flex h-20 flex-col items-center justify-center gap-1.5 rounded-[10px] border bg-surface px-1 py-2.5 text-center text-xs font-semibold leading-4 ${border}`}
      >
        <Icon name={node.icon} size={18} className="text-primary" />
        {l(node.label)}
      </li>
    )
  }

  return (
    <li className={`flex min-h-14 items-center gap-3 rounded-[10px] border bg-surface px-3 py-2 text-sm leading-5 ${border}`}>
      <Icon name={node.icon} size={18} className="text-primary" />
      <span>
        <b className="font-semibold">{l(node.label)}</b>
        <br />
        <span className="text-xs leading-4 text-muted">{l(node.detail)}</span>
      </span>
    </li>
  )
}

/** Narrow-screen diagram: the four lanes stacked top to bottom. */
export function ArchitectureStack() {
  const { t, l } = useLocale()

  return (
    <div role="group" aria-label={t.dashboard.architectureAria} className="mx-auto flex max-w-xl flex-col">
      {architecture.map((layer, index) => {
        const layout = laneLayouts[layer.id]
        return (
          <div key={layer.id} className="flex flex-col">
            {index > 0 && <DownArrow />}
            <div className="rounded-xl bg-bg p-3">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-muted">
                  <span className="text-primary">{String(index + 1).padStart(2, '0')}</span>
                  {'  '}
                  {l(layer.title)}
                </p>
                {index === 0 && (
                  <span className="flex items-center gap-1.5 font-mono text-[11px] leading-4 text-success">
                    <StatusDot size="sm" />
                    24/7
                  </span>
                )}
              </div>
              <ul className={`m-0 list-none p-0 ${layout.list}`}>
                {layer.nodes.map((node) => (
                  <StackNode key={node.id} node={node} isTile={layout.isTile} />
                ))}
              </ul>
            </div>
          </div>
        )
      })}
    </div>
  )
}
