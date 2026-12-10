import { useLocation } from 'react-router'
import { paths } from '../../router/routes'
import { ActionButton } from '../../shared/components/ActionButton'
import { useLocale } from '../../shared/i18n/useLocale'

export default function NotFoundPage() {
  const { t } = useLocale()
  const { pathname } = useLocation()

  return (
    <section aria-labelledby="not-found-title" className="flex flex-1 items-center px-5 py-24 md:px-8">
      <div className="mx-auto w-full max-w-[1216px]">
        {/* The request line reads like a server log: GET /path → 404 Not Found */}
        <p className="break-all font-mono text-[13px] leading-5 text-muted">
          GET <span className="text-fg">{pathname}</span> → <span className="text-primary">{t.notFound.status}</span>
        </p>
        <h1
          id="not-found-title"
          className="m-0 mt-6 text-[44px] font-semibold leading-[48px] tracking-[-0.045em] md:text-[72px] md:leading-[76px]"
        >
          {t.notFound.title}
        </h1>
        <p className="mt-5 max-w-[520px] text-[17px] leading-[26px] text-muted md:text-lg md:leading-7">{t.notFound.text}</p>
        <ActionButton to={paths.dashboard} startIcon="arrowLeft" className="mt-10">
          {t.notFound.back}
        </ActionButton>
      </div>
    </section>
  )
}
