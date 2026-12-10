import Avatar from '@mui/material/Avatar'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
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
      <Stack className="flex-1 justify-center">
        <Stack direction="row" className="items-center gap-3 motion-safe:animate-rise md:gap-3.5">
          {/* Falls back to the initials when the photo is missing or fails to load */}
          <Avatar
            src={avatarSrc}
            alt={profile.name}
            className="size-11 border border-line-strong bg-primary-soft text-[15px] font-semibold text-primary md:size-12 md:text-base"
          >
            {initials}
          </Avatar>
          <Stack>
            <Typography component="span" className="text-[15px] font-semibold leading-5 md:text-base md:leading-[22px]">
              {profile.name}
            </Typography>
            <Typography component="span" className="text-[13px] leading-[18px] text-muted md:text-sm md:leading-5">
              {l(profile.role)}
            </Typography>
          </Stack>
        </Stack>

        <Typography
          component="h1"
          id="hero-title"
          className="mt-8 max-w-[1000px] text-[42px] font-semibold leading-[44px] tracking-[-0.045em] motion-safe:animate-rise motion-safe:[animation-delay:.08s] md:mt-10 md:text-[76px] md:leading-[80px]"
        >
          {t.dashboard.heroTitleLead}{' '}
          <Typography component="span" className="text-muted">
            {t.dashboard.heroTitleTail}
          </Typography>
        </Typography>

        <Typography
          component="p"
          className="mt-5 max-w-[680px] text-[17px] leading-[26px] text-muted motion-safe:animate-rise motion-safe:[animation-delay:.16s] md:mt-7 md:text-xl md:leading-8"
        >
          {l(profile.summary)}
        </Typography>

        <Stack className="mt-8 gap-2.5 motion-safe:animate-rise motion-safe:[animation-delay:.24s] sm:flex-row sm:flex-wrap sm:gap-3 md:mt-10">
          <ActionButton onClick={() => goToSection(sections.contact)} size="hero" endIcon="arrowRight">
            {t.dashboard.contactCta}
          </ActionButton>
          <ActionButton onClick={() => goToSection(sections.architecture)} size="hero" variant="outline">
            {t.dashboard.architectureCta}
          </ActionButton>
        </Stack>

        <Stack
          component="ul"
          aria-label={t.dashboard.statusLabel}
          className="m-0 mt-8 list-none gap-2 p-0 font-mono text-[13px] leading-5 text-muted motion-safe:animate-rise motion-safe:[animation-delay:.32s] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-3 md:mt-10"
        >
          <Stack component="li" direction="row" className="items-center gap-2.5 text-success">
            <StatusDot />
            {t.dashboard.available}
          </Stack>
          <Typography component="li">
            {l(profile.location)} · {profile.timezone}
          </Typography>
          <Typography component="li">{l(profile.languages)}</Typography>
        </Stack>
      </Stack>

      <StatsRow />
    </Section>
  )
}