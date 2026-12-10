import { sections } from '../../../../router/routes'
import { ActionButton } from '../../../../shared/components/ActionButton'
import { Section } from '../../../../shared/components/Section'
import { socialLinks } from '../../../../shared/constants/socialLinks'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { isSafeUrl, isValidEmail } from '../validations'

/** 05 · Closing call to action, in a raised panel. */
export function ContactSection() {
  const { t } = useLocale()

  return (
    <Section id={sections.contact} labelledBy="contact-title" variant="plain">
      <div className="reveal flex flex-wrap items-end justify-between gap-8 rounded-[20px] border border-line bg-surface p-6 md:gap-10 md:rounded-3xl md:p-16">
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-primary md:text-xs">
            {t.dashboard.contactKicker}
          </p>
          <h2
            id="contact-title"
            className="m-0 mt-3 text-[36px] font-semibold leading-10 tracking-[-0.045em] md:mt-4 md:text-[60px] md:leading-[64px]"
          >
            {t.dashboard.contactTitle}
          </h2>
          <p className="mt-4 max-w-[540px] text-base leading-[26px] text-muted md:mt-5 md:text-lg md:leading-7">
            {t.dashboard.contactText}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          {isSafeUrl(socialLinks.linkedin) && (
            <ActionButton href={socialLinks.linkedin} size="xl" endIcon="arrowUpRight">
              {t.dashboard.contactLinkedin}
            </ActionButton>
          )}
          {isSafeUrl(socialLinks.github) && (
            <ActionButton href={socialLinks.github} size="xl" variant="outline" endIcon="arrowUpRight">
              GitHub
            </ActionButton>
          )}
          {isValidEmail(socialLinks.email) && (
            <ActionButton href={`mailto:${socialLinks.email}`} isExternal={false} size="xl" variant="outline" startIcon="mail">
              {socialLinks.email}
            </ActionButton>
          )}
          {isSafeUrl(socialLinks.cv) && (
            <ActionButton href={socialLinks.cv} size="xl" variant="outline" endIcon="arrowUpRight">
              {t.dashboard.contactCv}
            </ActionButton>
          )}
        </div>
      </div>
    </Section>
  )
}
