import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useLocation } from 'react-router'
import { paths } from '../../router/routes'
import { ActionButton } from '../../shared/components/ActionButton'
import { useLocale } from '../../shared/i18n/useLocale'

export default function NotFoundPage() {
  const { t } = useLocale()
  const { pathname } = useLocation()

  return (
    <Stack
      component="section"
      direction="row"
      aria-labelledby="not-found-title"
      className="flex-1 items-center px-5 py-24 md:px-8"
    >
      <Box className="mx-auto w-full max-w-[1216px]">
        {/* The request line reads like a server log: GET /path → 404 Not Found */}
        <Typography component="p" className="break-all font-mono text-[13px] leading-5 text-muted">
          GET{' '}
          <Typography component="span" className="text-fg">
            {pathname}
          </Typography>{' '}
          →{' '}
          <Typography component="span" className="text-primary">
            {t.notFound.status}
          </Typography>
        </Typography>
        <Typography
          component="h1"
          id="not-found-title"
          className="mt-6 text-[44px] font-semibold leading-[48px] tracking-[-0.045em] md:text-[72px] md:leading-[76px]"
        >
          {t.notFound.title}
        </Typography>
        <Typography component="p" className="mt-5 max-w-[520px] text-[17px] leading-[26px] text-muted md:text-lg md:leading-7">
          {t.notFound.text}
        </Typography>
        <ActionButton to={paths.dashboard} startIcon="arrowLeft" className="mt-10">
          {t.notFound.back}
        </ActionButton>
      </Box>
    </Stack>
  )
}