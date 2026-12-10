import { useState } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ActionButton } from '../../../../shared/components/ActionButton'
import { ChipList } from '../../../../shared/components/ChipList'
import { Icon } from '../../../../shared/components/Icon'
import { useLocale } from '../../../../shared/i18n/useLocale'
import type { Project } from '../types'
import { isSafeUrl } from '../validations'
import { DemoDialog } from './DemoDialog'

/** Labs project: preview, description, stack and the try / demo / code actions. */
export function ProjectCard({ project }: { project: Project }) {
  const { t, l } = useLocale()
  const [isDemoOpen, setIsDemoOpen] = useState(false)
  const demoUrl = isSafeUrl(project.demoUrl) ? project.demoUrl : undefined
  const repoUrl = isSafeUrl(project.repoUrl) ? project.repoUrl : undefined
  const previewUrl = isSafeUrl(project.previewUrl) ? project.previewUrl : undefined

  return (
    <Stack component="li" className="overflow-hidden rounded-2xl border border-line bg-surface">
      <Box aria-hidden="true" className="grid h-[168px] place-items-center border-b border-line bg-surface-2 text-muted">
        {previewUrl ? (
          <Box component="img" src={previewUrl} alt="" loading="lazy" className="size-full object-cover" />
        ) : (
          <Icon name="flask" size={28} />
        )}
      </Box>

      <Stack className="flex-1 gap-2.5 p-6">
        <Typography component="h2" className="text-lg font-semibold leading-[26px]">
          {project.name}
        </Typography>
        <Typography component="p" className="text-sm leading-[22px] text-muted">
          {l(project.description)}
        </Typography>
        <ChipList items={project.stack} tone="muted" size="sm" label={t.labs.stack} className="mt-1.5" />

        <Stack direction="row" className="mt-auto flex-wrap gap-2 pt-4">
          {project.embeddable && demoUrl && (
            <ActionButton onClick={() => setIsDemoOpen(true)} size="md" startIcon="play">
              {t.labs.tryHere}
            </ActionButton>
          )}
          {demoUrl && (
            <ActionButton href={demoUrl} size="md" variant="outline" endIcon="arrowUpRight">
              {t.labs.demo}
            </ActionButton>
          )}
          {repoUrl && (
            <ActionButton href={repoUrl} size="md" variant="ghost" startIcon="code">
              {t.labs.repo}
            </ActionButton>
          )}
        </Stack>
      </Stack>

      {project.embeddable && demoUrl && (
        <DemoDialog
          project={project}
          demoUrl={demoUrl}
          repoUrl={repoUrl}
          isOpen={isDemoOpen}
          onClose={() => setIsDemoOpen(false)}
        />
      )}
    </Stack>
  )
}