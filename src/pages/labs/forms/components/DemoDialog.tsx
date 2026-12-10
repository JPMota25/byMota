import Box from '@mui/material/Box'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ActionButton } from '../../../../shared/components/ActionButton'
import { Icon } from '../../../../shared/components/Icon'
import { useLocale } from '../../../../shared/i18n/useLocale'
import type { Project } from '../types'

interface DemoDialogProps {
  project: Project
  /** Validated https URL of the demo. */
  demoUrl: string
  /** Validated https URL of the repository, if any. */
  repoUrl?: string
  isOpen: boolean
  onClose: () => void
}

/** Runs a project's demo in a sandboxed iframe. Esc closes and focus returns to the trigger (MUI). */
export function DemoDialog({ project, demoUrl, repoUrl, isOpen, onClose }: DemoDialogProps) {
  const { t } = useLocale()
  const titleId = `demo-title-${project.id}`

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      aria-labelledby={titleId}
      maxWidth={false}
      slotProps={{
        backdrop: { className: 'bg-[rgb(10_9_7/0.74)]' },
        paper: {
          className:
            'm-3 flex h-[calc(100dvh-24px)] w-full max-w-[1040px] flex-col overflow-hidden rounded-[20px] border border-line-strong bg-surface bg-none text-fg shadow-none md:m-8 md:h-[min(756px,calc(100dvh-64px))]',
        },
      }}
    >
      <Stack
        direction="row"
        className="min-h-[76px] shrink-0 flex-wrap items-center gap-2 border-b border-line py-3 pl-5 pr-3 md:gap-4 md:pl-6 md:pr-4"
      >
        <Stack className="min-w-0 flex-1">
          <Typography component="h2" id={titleId} className="truncate text-[17px] font-semibold leading-6">
            {project.name}
          </Typography>
          <Typography component="span" className="truncate font-mono text-xs leading-[18px] text-muted">
            {project.stack.join(' · ')}
          </Typography>
        </Stack>
        {repoUrl && (
          <ActionButton href={repoUrl} size="md" variant="ghost" startIcon="code">
            {t.labs.repo}
          </ActionButton>
        )}
        <ActionButton href={demoUrl} size="md" variant="outline" endIcon="arrowUpRight">
          {t.labs.openNewTab}
        </ActionButton>
        <IconButton
          aria-label={t.labs.close}
          onClick={onClose}
          className="grid size-11 place-items-center rounded-[10px] p-0 text-fg hover:bg-surface-2"
        >
          <Icon name="close" />
        </IconButton>
      </Stack>
      <Box
        component="iframe"
        title={project.name}
        src={demoUrl}
        loading="lazy"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-forms"
        className="m-3 flex-1 rounded-xl border border-line bg-bg md:m-4"
      />
    </Dialog>
  )
}