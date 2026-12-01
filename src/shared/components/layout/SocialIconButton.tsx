import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import type { SvgIconComponent } from '@mui/icons-material'

interface SocialIconButtonProps {
  /** Renders nothing when empty. */
  href: string
  label: string
  icon: SvgIconComponent
}

/** Icon link to a social profile, always opened in a new tab. */
export function SocialIconButton({ href, label, icon: Icon }: SocialIconButtonProps) {
  if (!href) return null

  return (
    <Tooltip title={label}>
      <IconButton
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="text-muted hover:text-fg"
      >
        <Icon fontSize="small" />
      </IconButton>
    </Tooltip>
  )
}
