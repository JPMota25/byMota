import { useLocale } from '../../i18n/useLocale'

/** Site footer: copyright and the stack this site is built with. */
export function Footer() {
  const { t } = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line px-5 py-4 md:px-8 md:py-7">
      <div className="mx-auto flex max-w-[1216px] flex-col justify-between gap-1.5 font-mono text-[11px] leading-4 text-muted md:flex-row md:flex-wrap md:gap-3 md:text-xs">
        <span>© {year} JP Mota · byMota</span>
        <span>{t.footer.builtWith}</span>
      </div>
    </footer>
  )
}
