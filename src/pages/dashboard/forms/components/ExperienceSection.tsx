import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { sections } from '../../../../router/routes'
import { Section } from '../../../../shared/components/Section'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { ExperienceTimeline } from './ExperienceTimeline'
import { PrinciplesList } from './PrinciplesList'
import { StackTabs } from './StackTabs'

const h2Class = 'text-[30px] font-semibold leading-[34px] tracking-[-0.035em] md:text-[44px] md:leading-[50px]'

/** 03 · Everyday stack, current position and working principles. */
export function ExperienceSection() {
  const { t } = useLocale()

  return (
    <Section id={sections.experience} labelledBy="experience-title">
      <Typography component="p" className="reveal font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-primary md:text-xs">
        {t.dashboard.experienceKicker}
      </Typography>

      <Box className="reveal mt-3 md:mt-6">
        <Typography component="h2" className={h2Class}>
          {t.dashboard.stackTitle}
        </Typography>
        <Box className="mt-6 md:mt-8">
          <StackTabs />
        </Box>
      </Box>

      <Stack direction="row" className="mt-16 flex-wrap items-start gap-x-16 gap-y-12">
        <Box className="min-w-0 flex-[3_1_520px]">
          <Typography component="h2" id="experience-title" className={`reveal ${h2Class}`}>
            {t.dashboard.experienceTitle}
          </Typography>
          <Box className="reveal mt-6 md:mt-8">
            <ExperienceTimeline />
          </Box>
        </Box>
        <Box className="min-w-0 flex-[2_1_360px]">
          <PrinciplesList />
        </Box>
      </Stack>
    </Section>
  )
}