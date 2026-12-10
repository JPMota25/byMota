import Link from '@mui/material/Link'
import type { IconName } from '../../constants/icons'
import { Icon } from '../Icon'

interface SocialIconButtonProps {
  /** Renders nothing when empty. */
  href: string
  label: string
  icon: IconName
}

/** Icon link to a social profile, always opened in a new tab. */
export function SocialIconButton({ href, label, icon }: SocialIconButtonProps) {
  if (!href) return null

  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-10 place-items-center rounded-[10px] text-fg transition-colors duration-150 hover:bg-surface-2"
    >
      <Icon name={icon} />
    </Link>
  )
}