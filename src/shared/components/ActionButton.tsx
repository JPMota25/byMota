import type { ReactNode } from 'react'
import ButtonBase from '@mui/material/ButtonBase'
import { Link as RouterLink, type To } from 'react-router'
import type { IconName } from '../constants/icons'
import { Icon } from './Icon'

export type ActionButtonVariant = 'primary' | 'outline' | 'ghost' | 'accent'
export type ActionButtonSize = 'md' | 'lg' | 'xl' | 'hero'

interface BaseProps {
  /**
   * - `primary`: amber fill, the one main action of a block.
   * - `outline`: bordered secondary action.
   * - `ghost`: borderless tertiary action.
   * - `accent`: borderless, amber text (inline "follow" style links).
   */
  variant?: ActionButtonVariant
  /** `md` 40px (cards), `lg` 48px (page actions), `xl` 52px (contact), `hero` 52px on phones and 48px above. */
  size?: ActionButtonSize
  startIcon?: IconName
  endIcon?: IconName
  children: ReactNode
  /** Outer spacing only (e.g. `mt-10`). */
  className?: string
}

type ActionButtonProps = BaseProps &
  (
    | {
        href: string
        /** New tab with noopener/noreferrer (default). Set false for `mailto:` links. */
        isExternal?: boolean
        to?: never
        onClick?: never
      }
    | { to: To; href?: never; onClick?: never }
    | { onClick: () => void; href?: never; to?: never }
  )

const variants: Record<ActionButtonVariant, string> = {
  primary: 'bg-primary font-semibold text-on-primary hover:brightness-[1.06]',
  outline: 'border border-line-strong font-medium text-fg hover:bg-surface-2',
  ghost: 'font-medium text-fg hover:bg-surface-2',
  accent: 'font-medium text-primary hover:bg-primary-soft',
}

const sizes: Record<ActionButtonSize, { root: string; icon: number }> = {
  md: { root: 'h-10 gap-2 px-3.5 text-sm', icon: 16 },
  lg: { root: 'h-12 gap-2.5 px-5 text-[15px]', icon: 18 },
  xl: { root: 'h-[52px] gap-2.5 px-[22px] text-[15px]', icon: 18 },
  hero: { root: 'h-[52px] gap-2.5 px-5 text-base sm:h-12 sm:text-[15px]', icon: 18 },
}

/**
 * Button-styled action on MUI ButtonBase. Renders an `<a>` (new tab with noopener by default)
 * for `href`, a router `<Link>` for `to`, and a `<button>` for `onClick`.
 */
export function ActionButton({
  variant = 'primary',
  size = 'lg',
  startIcon,
  endIcon,
  children,
  className = '',
  ...target
}: ActionButtonProps) {
  const style = sizes[size]
  const classes = `inline-flex items-center justify-center rounded-[10px] no-underline transition duration-150 ease-out ${style.root} ${variants[variant]} ${className}`
  const content = (
    <>
      {startIcon && <Icon name={startIcon} size={style.icon} isFilled={startIcon === 'play'} />}
      {children}
      {endIcon && <Icon name={endIcon} size={style.icon} />}
    </>
  )

  if (target.href !== undefined) {
    const external = target.isExternal === false ? {} : { target: '_blank', rel: 'noopener noreferrer' }
    return (
      <ButtonBase href={target.href} {...external} className={classes}>
        {content}
      </ButtonBase>
    )
  }
  if (target.to !== undefined) {
    return (
      <ButtonBase component={RouterLink} to={target.to} className={classes}>
        {content}
      </ButtonBase>
    )
  }
  return (
    <ButtonBase onClick={target.onClick} className={classes}>
      {content}
    </ButtonBase>
  )
}
