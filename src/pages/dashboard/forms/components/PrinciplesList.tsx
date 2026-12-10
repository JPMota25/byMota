import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { principles } from '../data'

/** "How I work": numbered principles with hairline separators. */
export function PrinciplesList() {
  const { t, l } = useLocale()

  return (
    <Box>
      <Typography component="h3" className="font-mono text-xs font-medium leading-4 uppercase tracking-[0.08em] text-muted">
        {t.dashboard.principlesTitle}
      </Typography>
      <Box component="ol" className="m-0 mt-4 list-none p-0">
        {principles.map((principle, index) => (
          <Stack component="li" direction="row" key={principle.id} className="reveal gap-4 border-t border-line py-[18px]">
            <Typography component="span" className="font-mono text-xs leading-[22px] text-primary">
              {String(index + 1).padStart(2, '0')}
            </Typography>
            <Stack component="span" className="gap-0.5">
              <Typography component="span" className="text-base font-semibold leading-[22px]">
                {l(principle.title)}
              </Typography>
              <Typography component="span" className="text-sm leading-5 text-muted">
                {l(principle.description)}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Box>
    </Box>
  )
}