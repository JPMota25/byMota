import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import type { SvgIconComponent } from '@mui/icons-material'
import type { ReactNode } from 'react'

export type DashboardCardVariant = 'default' | 'highlight' | 'compact'

interface DashboardCardProps {
  title?: string
  icon?: SvgIconComponent
  /** Element on the right side of the header (chip, button...). */
  action?: ReactNode
  /** Used as a navigation anchor. */
  id?: string
  /**
   * - `default`: standard card.
   * - `highlight`: primary-tinted border and background, for the main card of a page.
   * - `compact`: tighter header and body padding, for small side cards.
   */
  variant?: DashboardCardVariant
  children: ReactNode
}

const variants: Record<DashboardCardVariant, { card: string; header: string; body: string }> = {
  default: { card: 'border-line bg-surface', header: 'px-5 py-3', body: 'p-5' },
  highlight: { card: 'border-primary/40 bg-surface bg-linear-to-br from-primary/[0.06] to-transparent', header: 'px-5 py-3', body: 'p-5' },
  compact: { card: 'border-line bg-surface', header: 'px-4 py-2', body: 'p-4' },
}

/** Base card for the whole dashboard: uniform header + body. */
export function DashboardCard({ title, icon: Icon, action, id, variant = 'default', children }: DashboardCardProps) {
  const style = variants[variant]

  return (
    <Card
      id={id}
      component="section"
      data-variant={variant}
      className={`h-full scroll-mt-24 rounded-xl border shadow-none ${style.card}`}
    >
      {title && (
        <header className={`flex items-center gap-2 border-b border-line ${style.header}`}>
          {Icon && <Icon fontSize="small" className="text-primary" />}
          <Typography component="h2" className="flex-1 text-xs font-semibold uppercase tracking-wider text-muted">
            {title}
          </Typography>
          {action}
        </header>
      )}
      <div className={style.body}>{children}</div>
    </Card>
  )
}
