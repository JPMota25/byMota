import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import BadgeOutlined from '@mui/icons-material/BadgeOutlined'
import { ChipList } from '../../../../shared/components/ChipList'
import { DashboardCard } from '../../../../shared/components/DashboardCard'
import { Timeline } from '../../../../shared/components/Timeline'
import { TimelineItem } from '../../../../shared/components/TimelineItem'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { experiences } from '../data'
import { sortExperiences } from '../validations'

export function ExperienceCard() {
  const { t, l } = useLocale()

  return (
    <DashboardCard id="experience" title={t.dashboard.experienceTitle} icon={BadgeOutlined}>
      <Timeline>
        {sortExperiences(experiences).map((item) => (
          <TimelineItem key={item.id} isHighlighted={item.current}>
            <div className="flex flex-wrap items-center gap-2">
              <Typography className="text-base font-semibold text-fg">{l(item.role)}</Typography>
              {item.current && <Chip label={t.dashboard.current} className="h-5 bg-success/15 text-[11px] text-success" />}
            </div>
            <Typography className="text-sm text-muted">
              {item.company} · <span className="font-mono text-xs">{l(item.period)}</span>
            </Typography>
            <Typography className="mt-2 text-sm leading-relaxed text-muted">{l(item.description)}</Typography>
            <ChipList items={item.tags} tone="muted" isMono className="mt-3" />
          </TimelineItem>
        ))}
      </Timeline>
    </DashboardCard>
  )
}
