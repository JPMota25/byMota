import Typography from '@mui/material/Typography'
import LayersOutlined from '@mui/icons-material/LayersOutlined'
import { ChipList } from '../../../../shared/components/ChipList'
import { DashboardCard } from '../../../../shared/components/DashboardCard'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { skillGroups } from '../data'

export function StackCard() {
  const { t, l } = useLocale()

  return (
    <DashboardCard id="stack" title={t.dashboard.stackTitle} icon={LayersOutlined}>
      <div className="flex flex-col gap-5">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <Typography className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">
              {l(group.title)}
            </Typography>
            <ChipList
              tone="muted"
              items={[...group.core.map((label) => ({ label, tone: 'primary' as const })), ...group.other]}
            />
          </div>
        ))}
      </div>
    </DashboardCard>
  )
}
