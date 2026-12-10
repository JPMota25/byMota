import type { Locale } from '../i18n/context'
import { useLocale } from '../i18n/useLocale'

const locales: Locale[] = ['pt', 'en']

/** PT/EN segmented pill. */
export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale()

  return (
    <div role="group" aria-label={t.topbar.language} className="flex rounded-full border border-line-strong p-[3px]">
      {locales.map((code) => {
        const isActive = code === locale
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            onClick={() => setLocale(code)}
            className={`h-[30px] min-w-10 cursor-pointer rounded-full px-2.5 font-mono text-xs font-medium uppercase transition-colors duration-150 ${
              isActive ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
            }`}
          >
            {code}
          </button>
        )
      })}
    </div>
  )
}
