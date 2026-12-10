import { useState } from 'react'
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
    <li className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div aria-hidden="true" className="grid h-[168px] place-items-center border-b border-line bg-surface-2 text-muted">
        {previewUrl ? (
          <img src={previewUrl} alt="" loading="lazy" className="size-full object-cover" />
        ) : (
          <Icon name="flask" size={28} />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <h2 className="m-0 text-lg font-semibold leading-[26px]">{project.name}</h2>
        <p className="text-sm leading-[22px] text-muted">{l(project.description)}</p>
        <ChipList items={project.stack} tone="muted" size="sm" label={t.labs.stack} className="mt-1.5" />

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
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
        </div>
      </div>

      {project.embeddable && demoUrl && (
        <DemoDialog project={project} demoUrl={demoUrl} isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      )}
    </li>
  )
}
