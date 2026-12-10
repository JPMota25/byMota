import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useLocale } from '../../i18n/useLocale'

/** Site footer: copyright and the stack this site is built with. */
export function Footer() {
  const { t } = useLocale()
  const year = new Date().getFullYear()

  return (
    <Box component="footer" className="border-t border-line px-5 py-4 md:px-8 md:py-7">
      <Stack className="mx-auto max-w-[1216px] justify-between gap-1.5 font-mono text-[11px] leading-4 text-muted md:flex-row md:flex-wrap md:gap-3 md:text-xs">
        <Typography component="span">© {year} JP Mota · byMota</Typography>
        <Typography component="span">{t.footer.builtWith}</Typography>
      </Stack>
    </Box>
  )
}