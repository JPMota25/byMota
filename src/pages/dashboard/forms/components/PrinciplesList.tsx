import { useLocale } from '../../../../shared/i18n/useLocale'
import { principles } from '../data'

/** "How I work": numbered principles with hairline separators. */
export function PrinciplesList() {
  const { t, l } = useLocale()

  return (
    <div>
      <h3 className="m-0 font-mono text-xs font-medium leading-4 uppercase tracking-[0.08em] text-muted">
        {t.dashboard.principlesTitle}
      </h3>
      <ol className="m-0 mt-4 list-none p-0">
        {principles.map((principle, index) => (
          <li key={principle.id} className="reveal flex gap-4 border-t border-line py-[18px]">
            <span className="font-mono text-xs leading-[22px] text-primary">{String(index + 1).padStart(2, '0')}</span>
            <span className="flex flex-col gap-0.5">
              <span className="text-base font-semibold leading-[22px]">{l(principle.title)}</span>
              <span className="text-sm leading-5 text-muted">{l(principle.description)}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
