import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import PersonOutlined from '@mui/icons-material/PersonOutlined'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import { ChipList } from '../../../../shared/components/ChipList'
import { DashboardCard } from '../../../../shared/components/DashboardCard'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { profile } from '../data'
import { isSafeUrl } from '../validations'

export function ProfileCard() {
  const { t, l } = useLocale()
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
  // Scrolls directly instead of changing the URL hash, so repeated clicks keep working
  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const avatarSrc = profile.avatarUrl && isSafeUrl(profile.avatarUrl) ? profile.avatarUrl : undefined

  return (
    <DashboardCard id="overview" title={t.dashboard.profileTitle} icon={PersonOutlined} variant="highlight">
      <div className="flex items-center gap-4">
        {/* Falls back to the initials when the photo is missing or fails to load */}
        <Avatar
          src={avatarSrc}
          alt={profile.name}
          className="size-16 bg-fg/[0.06] font-mono text-xl font-semibold text-fg"
        >
          {initials}
        </Avatar>
        <div className="min-w-0">
          <Typography component="h1" className="text-2xl font-semibold tracking-tight text-fg">
            {profile.name}
          </Typography>
          <Typography className="mt-0.5 text-sm font-medium text-primary">{l(profile.role)}</Typography>
        </div>
      </div>
      <Typography className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{l(profile.summary)}</Typography>
      <ChipList items={profile.focus} isMono className="mt-4" />
      <Button
        onClick={handleContactClick}
        variant="contained"
        disableElevation
        endIcon={<ArrowForwardRounded />}
        className="mt-5 rounded-lg"
      >
        {t.dashboard.contactCta}
      </Button>
    </DashboardCard>
  )
}
