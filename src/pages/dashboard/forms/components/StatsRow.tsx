import { useLocale } from '../../../../shared/i18n/useLocale'
import { stats } from '../data'
import { isValidStat } from '../validations'

/** Key numbers under the hero; a trailing "+" is drawn in the accent color. */
export function StatsRow() {
  const { t, l } = useLocale()

  return (
    <ul
      aria-label={t.dashboard.statsLabel}
      className="m-0 mt-14 grid list-none grid-cols-2 gap-x-4 gap-y-6 p-0 motion-safe:animate-rise motion-safe:[animation-delay:.48s] md:mt-12 md:grid-cols-4 md:gap-8"
    >
      {stats.filter(isValidStat).map((stat) => {
        const hasPlus = stat.value.endsWith('+')
        return (
          <li key={stat.id} className="border-t border-line-strong pt-4 md:pt-6">
            <p className="text-[40px] font-medium leading-[44px] tracking-[-0.045em] md:text-[56px] md:leading-[60px]">
              {hasPlus ? stat.value.slice(0, -1) : stat.value}
              {hasPlus && <span className="text-primary">+</span>}
            </p>
            <p className="mt-1.5 max-w-60 text-[13px] leading-[18px] text-muted md:mt-2.5 md:text-[15px] md:leading-[22px]">
              {l(stat.label)}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
