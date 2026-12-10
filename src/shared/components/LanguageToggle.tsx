import ButtonBase from '@mui/material/ButtonBase'
import Stack from '@mui/material/Stack'
import type { Locale } from '../i18n/context'
import { useLocale } from '../i18n/useLocale'

const locales: Locale[] = ['pt', 'en']

/** PT/EN segmented pill. */
export function LanguageToggle() {
  const { locale, setLocale, t } = useLocale()

  return (
    <Stack
      direction="row"
      role="group"
      aria-label={t.topbar.language}
      className="rounded-full border border-line-strong p-[3px]"
    >
      {locales.map((code) => {
        const isActive = code === locale
        return (
          <ButtonBase
            key={code}
            aria-pressed={isActive}
            onClick={() => setLocale(code)}
            className={`h-[30px] min-w-10 rounded-full px-2.5 font-mono text-xs font-medium uppercase transition-colors duration-150 ${
              isActive ? 'bg-fg text-bg' : 'text-muted hover:text-fg'
            }`}
          >
            {code}
          </ButtonBase>
        )
      })}
    </Stack>
  )
}
