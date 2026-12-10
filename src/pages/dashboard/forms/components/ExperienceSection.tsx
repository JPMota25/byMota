import { sections } from '../../../../router/routes'
import { Section } from '../../../../shared/components/Section'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { ExperienceTimeline } from './ExperienceTimeline'
import { PrinciplesList } from './PrinciplesList'
import { StackTabs } from './StackTabs'

const h2Class =
  'm-0 text-[30px] font-semibold leading-[34px] tracking-[-0.035em] md:text-[44px] md:leading-[50px]'

/** 03 · Everyday stack, current position and working principles. */
export function ExperienceSection() {
  const { t } = useLocale()

  return (
    <Section id={sections.experience} labelledBy="experience-title">
      <p className="reveal font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-primary md:text-xs">
        {t.dashboard.experienceKicker}
      </p>

      <div className="reveal mt-3 md:mt-6">
        <h2 className={h2Class}>{t.dashboard.stackTitle}</h2>
        <div className="mt-6 md:mt-8">
          <StackTabs />
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-start gap-x-16 gap-y-12">
        <div className="min-w-0 flex-[3_1_520px]">
          <h2 id="experience-title" className={`reveal ${h2Class}`}>
            {t.dashboard.experienceTitle}
          </h2>
          <div className="reveal mt-6 md:mt-8">
            <ExperienceTimeline />
          </div>
        </div>
        <div className="min-w-0 flex-[2_1_360px]">
          <PrinciplesList />
        </div>
      </div>
    </Section>
  )
}
