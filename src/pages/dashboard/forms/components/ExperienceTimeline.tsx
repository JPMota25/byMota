import { ChipList } from '../../../../shared/components/ChipList'
import { StatusDot } from '../../../../shared/components/StatusDot'
import { Timeline } from '../../../../shared/components/Timeline'
import { TimelineItem } from '../../../../shared/components/TimelineItem'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { experiences } from '../data'
import { sortExperiences } from '../validations'

/** Work history, current position first. */
export function ExperienceTimeline() {
  const { t, l } = useLocale()

  return (
    <Timeline>
      {sortExperiences(experiences).map((item) => (
        <TimelineItem key={item.id} isHighlighted={item.current}>
          <div className="flex flex-wrap items-center gap-2 md:gap-2.5">
            <span className="font-mono text-xs leading-[18px] text-muted md:text-[13px] md:leading-5">{l(item.period)}</span>
            {item.current && (
              <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-success-soft px-2.5 font-mono text-xs font-medium text-success">
                <StatusDot size="sm" isLive={false} />
                {t.dashboard.current}
              </span>
            )}
          </div>
          <h3 className="m-0 mt-3 text-xl font-semibold leading-[26px] tracking-[-0.02em] md:text-2xl md:leading-[30px]">
            {l(item.role)}
          </h3>
          <p className="mt-1 text-[15px] leading-6 text-muted md:text-base">{item.company}</p>
          <p className="mt-4 max-w-[620px] text-[15px] leading-6 md:text-base md:leading-[26px]">{l(item.description)}</p>
          <ChipList items={item.tags} tone="muted" size="sm" label={t.dashboard.technologies} className="mt-5" />
        </TimelineItem>
      ))}
    </Timeline>
  )
}
