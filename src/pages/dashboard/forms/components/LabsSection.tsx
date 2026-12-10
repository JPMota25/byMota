import { paths, sections } from '../../../../router/routes'
import { ActionButton } from '../../../../shared/components/ActionButton'
import { Section } from '../../../../shared/components/Section'
import { SectionHeader } from '../../../../shared/components/SectionHeader'
import { useLocale } from '../../../../shared/i18n/useLocale'

/** 04 · Teaser for the Labs page, which opens in a new tab. */
export function LabsSection() {
  const { t } = useLocale()

  return (
    <Section id={sections.labs} labelledBy="labs-section-title" variant="plain">
      <SectionHeader
        kicker={t.dashboard.labsKicker}
        title={t.dashboard.labsTitle}
        titleId="labs-section-title"
        description={t.dashboard.labsText}
      />
      <div className="reveal mt-8 md:mt-10">
        <ActionButton href={paths.labs} variant="outline" endIcon="arrowUpRight">
          {t.dashboard.labsCta}
        </ActionButton>
      </div>
    </Section>
  )
}
