import Typography from '@mui/material/Typography'
import type { SvgIconComponent } from '@mui/icons-material'

export type IconListVariant = 'badge' | 'plain' | 'node'

export interface IconListItem {
  id: string
  icon: SvgIconComponent
  title: string
  description?: string
}

interface IconListProps {
  items: IconListItem[]
  /**
   * - `badge`: bordered tiles in a two-column grid, icon inside a tinted square.
   * - `plain`: stacked rows with a bare secondary-colored icon.
   * - `node`: compact tinted rows with truncated text (diagram nodes).
   */
  variant?: IconListVariant
}

const variants: Record<
  IconListVariant,
  { list: string; item: string; icon: string; body: string; title: string; description: string }
> = {
  badge: {
    list: 'grid grid-cols-1 gap-2 sm:grid-cols-2',
    item: 'flex items-start gap-3 rounded-lg border border-line p-3',
    icon: 'grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary',
    body: 'min-w-0',
    title: 'text-sm font-medium text-fg',
    description: 'text-xs text-muted',
  },
  plain: {
    list: 'flex flex-col gap-4',
    item: 'flex gap-3',
    icon: 'mt-0.5 text-secondary',
    body: '',
    title: 'text-sm font-medium text-fg',
    description: 'text-xs leading-relaxed text-muted',
  },
  node: {
    list: 'flex flex-col gap-2',
    item: 'flex items-center gap-2.5 rounded-md bg-fg/[0.04] px-2.5 py-2',
    icon: 'text-primary',
    body: 'min-w-0',
    title: 'truncate text-sm font-medium text-fg',
    description: 'truncate text-xs text-muted',
  },
}

/** List of items with an icon, a title and an optional description. */
export function IconList({ items, variant = 'badge' }: IconListProps) {
  const style = variants[variant]

  return (
    <ul className={style.list}>
      {items.map(({ id, icon: Icon, title, description }) => (
        <li key={id} className={style.item}>
          {variant === 'badge' ? (
            <span className={style.icon}>
              <Icon fontSize="small" />
            </span>
          ) : (
            <Icon fontSize="small" className={style.icon} />
          )}
          <div className={style.body}>
            <Typography className={style.title}>{title}</Typography>
            {description && <Typography className={style.description}>{description}</Typography>}
          </div>
        </li>
      ))}
    </ul>
  )
}
