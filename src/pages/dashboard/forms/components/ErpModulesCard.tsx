import ViewModuleOutlined from '@mui/icons-material/ViewModuleOutlined'
import { DashboardCard } from '../../../../shared/components/DashboardCard'
import { IconList } from '../../../../shared/components/IconList'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { erpModules } from '../data'

export function ErpModulesCard() {
  const { t, l } = useLocale()
  const items = erpModules.map((module) => ({
    id: module.id,
    icon: module.icon,
    title: l(module.name),
    description: l(module.description),
  }))

  return (
    <DashboardCard id="modules" title={t.dashboard.modulesTitle} icon={ViewModuleOutlined}>
      <IconList items={items} variant="badge" />
    </DashboardCard>
  )
}
