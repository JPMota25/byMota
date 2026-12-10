import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { sections } from '../../../../router/routes'
import { Section } from '../../../../shared/components/Section'
import { SectionHeader } from '../../../../shared/components/SectionHeader'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { ArchitectureStack } from './ArchitectureStack'

/** 01 · The production system, as a four-lane diagram. */
export function ArchitectureSection() {
  const { t } = useLocale()

  return (
    <Section id={sections.architecture} labelledBy="architecture-title">
      <SectionHeader
        variant="split"
        kicker={t.dashboard.architectureKicker}
        title={t.dashboard.architectureTitle}
        titleId="architecture-title"
        description={t.dashboard.architectureText}
      />

      <Box className="reveal arch-timeline mt-7 overflow-x-auto rounded-2xl border border-line bg-surface p-[15px] md:mt-12 xl:p-[31px]">
        <Box className="hidden xl:block">
          <ArchitectureDiagram />
        </Box>
        <Box className="xl:hidden">
          <ArchitectureStack />
        </Box>
      </Box>

      <Typography component="p" className="reveal mt-4 max-w-[760px] text-sm leading-[22px] text-muted md:mt-5">
        {t.dashboard.architectureNote}
      </Typography>
    </Section>
  )
}