import Avatar from '@mui/material/Avatar'
import { sections } from '../../../../router/routes'
import { useSectionNav } from '../../../../router/useSectionNav'
import { ActionButton } from '../../../../shared/components/ActionButton'
import { Section } from '../../../../shared/components/Section'
import { StatusDot } from '../../../../shared/components/StatusDot'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { profile } from '../data'
import { isSafeUrl } from '../validations'
import { StatsRow } from './StatsRow'

/** First screen: who I am, the headline, the two main actions, status and key numbers. */
export function HeroSection() {
  const { t, l } = useLocale()
  const goToSection = useSectionNav()
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
  const avatarSrc = profile.avatarUrl && isSafeUrl(profile.avatarUrl) ? profile.avatarUrl : undefined

  return (
    <Section variant="hero" labelledBy="hero-title">
      <div className="flex flex-1 flex-col justify-center">
        <div className="flex items-center gap-3 motion-safe:animate-rise md:gap-3.5">
          {/* Falls back to the initials when the photo is missing or fails to load */}
          <Avatar
            src={avatarSrc}
            alt={profile.name}
            className="size-11 border border-line-strong bg-primary-soft text-[15px] font-semibold text-primary md:size-12 md:text-base"
          >
            {initials}
          </Avatar>
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold leading-5 md:text-base md:leading-[22px]">{profile.name}</span>
            <span className="text-[13px] leading-[18px] text-muted md:text-sm md:leading-5">{l(profile.role)}</span>
          </div>
        </div>

        <h1
          id="hero-title"
          className="m-0 mt-8 max-w-[1000px] text-[42px] font-semibold leading-[44px] tracking-[-0.045em] motion-safe:animate-rise motion-safe:[animation-delay:.08s] md:mt-10 md:text-[76px] md:leading-[80px]"
        >
          {t.dashboard.heroTitleLead} <span className="text-muted">{t.dashboard.heroTitleTail}</span>
        </h1>

        <p className="mt-5 max-w-[680px] text-[17px] leading-[26px] text-muted motion-safe:animate-rise motion-safe:[animation-delay:.16s] md:mt-7 md:text-xl md:leading-8">
          {l(profile.summary)}
        </p>

        <div className="mt-8 flex flex-col gap-2.5 motion-safe:animate-rise motion-safe:[animation-delay:.24s] sm:flex-row sm:flex-wrap sm:gap-3 md:mt-10">
          <ActionButton onClick={() => goToSection(sections.contact)} size="hero" endIcon="arrowRight">
            {t.dashboard.contactCta}
          </ActionButton>
          <ActionButton onClick={() => goToSection(sections.architecture)} size="hero" variant="outline">
            {t.dashboard.architectureCta}
          </ActionButton>
        </div>

        <ul
          aria-label={t.dashboard.statusLabel}
          className="m-0 mt-8 flex list-none flex-col gap-2 p-0 font-mono text-[13px] leading-5 text-muted motion-safe:animate-rise motion-safe:[animation-delay:.32s] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-3 md:mt-10"
        >
          <li className="flex items-center gap-2.5 text-success">
            <StatusDot />
            {t.dashboard.available}
          </li>
          <li>
            {l(profile.location)} · {profile.timezone}
          </li>
          <li>{l(profile.languages)}</li>
        </ul>
      </div>

      <StatsRow />
    </Section>
  )
}
