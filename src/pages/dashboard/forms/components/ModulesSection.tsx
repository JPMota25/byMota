import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { sections } from '../../../../router/routes'
import { Icon } from '../../../../shared/components/Icon'
import { Section } from '../../../../shared/components/Section'
import { SectionHeader } from '../../../../shared/components/SectionHeader'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { erpModules } from '../data'

/** 02 · ERP modules: rows on phones, a hairline grid of tiles above. */
export function ModulesSection() {
  const { t, l } = useLocale()

  return (
    <Section id={sections.modules} labelledBy="modules-title">
      <SectionHeader kicker={t.dashboard.modulesKicker} title={t.dashboard.modulesTitle} titleId="modules-title" />

      <Box
        component="ul"
        className="m-0 mt-6 grid list-none grid-cols-1 p-0 sm:mt-12 sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-2xl sm:border sm:border-line sm:bg-line lg:grid-cols-4"
      >
        {erpModules.map((module) => (
          <Stack
            component="li"
            direction="row"
            key={module.id}
            className="reveal items-center gap-3.5 border-t border-line py-3.5 sm:flex-col sm:items-start sm:gap-1.5 sm:border-0 sm:bg-bg sm:p-7"
          >
            <Box
              component="span"
              className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-primary-soft text-primary sm:mb-3.5"
            >
              <Icon name={module.icon} />
            </Box>
            <Stack component="span" className="gap-0.5 sm:gap-1.5">
              <Typography component="span" className="text-[15px] font-semibold leading-[22px] sm:text-base">
                {l(module.name)}
              </Typography>
              <Typography component="span" className="text-[13px] leading-[18px] text-muted sm:text-sm sm:leading-5">
                {l(module.description)}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Box>
    </Section>
  )
}