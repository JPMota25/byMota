import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { paths } from '../../router/routes'
import { ActionButton } from '../../shared/components/ActionButton'
import { Icon } from '../../shared/components/Icon'
import { Section } from '../../shared/components/Section'
import { SectionHeader } from '../../shared/components/SectionHeader'
import { socialLinks } from '../../shared/constants/socialLinks'
import { useLocale } from '../../shared/i18n/useLocale'
import { ProjectCard } from './forms/components/ProjectCard'
import { projects } from './forms/data'
import { getValidProjects, isSafeUrl } from './forms/validations'

export default function LabsPage() {
  const { t } = useLocale()
  const items = getValidProjects(projects)

  return (
    <Section variant="page" labelledBy="labs-title">
      <SectionHeader
        variant="page"
        kicker={t.labs.kicker}
        title={t.labs.title}
        titleId="labs-title"
        description={t.labs.subtitle}
      />

      {items.length === 0 ? (
        <Stack className="mt-6 flex-1 items-center justify-center rounded-[20px] border border-dashed border-line-strong px-5 py-5 text-center md:mt-14 md:flex-none md:px-8 md:py-20">
          <Box
            component="span"
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary md:size-14 md:rounded-[14px]"
          >
            <Icon name="flask" size={22} />
          </Box>
          <Typography
            component="h2"
            className="mt-4 text-xl font-semibold leading-7 tracking-[-0.02em] md:mt-6 md:text-2xl md:leading-8"
          >
            {t.labs.emptyTitle}
          </Typography>
          <Typography component="p" className="mt-2 max-w-[460px] text-[15px] leading-6 text-muted md:text-base md:leading-[26px]">
            {t.labs.emptyText}
          </Typography>
          <Stack direction="row" className="mt-5 flex-wrap justify-center gap-2 md:mt-8 md:gap-3">
            <ActionButton to={paths.dashboard} size="md" variant="outline">
              {t.labs.backHome}
            </ActionButton>
            {isSafeUrl(socialLinks.github) && (
              <ActionButton href={socialLinks.github} size="md" variant="accent" endIcon="arrowUpRight">
                {t.labs.followGithub}
              </ActionButton>
            )}
          </Stack>
        </Stack>
      ) : (
        <Box
          component="ul"
          className="m-0 mt-10 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-6 p-0 md:mt-14"
        >
          {items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Box>
      )}
    </Section>
  )
}