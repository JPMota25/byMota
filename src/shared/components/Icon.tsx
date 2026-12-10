import { iconPaths, type IconName } from '../constants/icons'

interface IconProps {
  name: IconName
  /** Rendered size in px (square). */
  size?: number
  /** Filled shape instead of a stroke (e.g. the play triangle). */
  isFilled?: boolean
  /** Color/spacing utilities (`text-primary`, `shrink-0`); the icon draws in currentColor. */
  className?: string
}

/** Decorative stroke icon; always hidden from assistive tech (label the control instead). */
export function Icon({ name, size = 20, isFilled = false, className = '' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? 'currentColor' : 'none'}
      stroke={isFilled ? 'none' : 'currentColor'}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}
