import VerifiedOutlined from '@mui/icons-material/VerifiedOutlined'
import { DashboardCard } from '../../../../shared/components/DashboardCard'
import { IconList } from '../../../../shared/components/IconList'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { principles } from '../data'

export function PrinciplesCard() {
  const { t, l } = useLocale()
  const items = principles.map((principle) => ({
    id: principle.id,
    icon: principle.icon,
    title: l(principle.title),
    description: l(principle.description),
  }))

  return (
    <DashboardCard title={t.dashboard.principlesTitle} icon={VerifiedOutlined} variant="compact">
      <IconList items={items} variant="plain" />
    </DashboardCard>
  )
}
