import { Fragment } from 'react'
import Typography from '@mui/material/Typography'
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined'
import EastRounded from '@mui/icons-material/EastRounded'
import { DashboardCard } from '../../../../shared/components/DashboardCard'
import { IconList } from '../../../../shared/components/IconList'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { architecture } from '../data'

/** Layered ERP diagram: devices → services → messaging → data. */
export function ArchitectureCard() {
  const { t, l } = useLocale()

  return (
    <DashboardCard id="architecture" title={t.dashboard.architectureTitle} icon={AccountTreeOutlined}>
      <Typography className="mb-5 text-sm text-muted">{t.dashboard.architectureHint}</Typography>

      <div className="flex flex-col items-stretch gap-3 lg:flex-row">
        {architecture.map((layer, index) => (
          <Fragment key={layer.id}>
            <div className="flex-1 rounded-lg border border-dashed border-line p-3">
              <Typography className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                {String(index + 1).padStart(2, '0')} · {l(layer.title)}
              </Typography>
              <IconList
                variant="node"
                items={layer.nodes.map((node) => ({
                  id: node.label,
                  icon: node.icon,
                  title: node.label,
                  description: l(node.detail),
                }))}
              />
            </div>
            {index < architecture.length - 1 && (
              <EastRounded aria-hidden className="mx-auto shrink-0 rotate-90 self-center text-muted lg:rotate-0" />
            )}
          </Fragment>
        ))}
      </div>
    </DashboardCard>
  )
}
