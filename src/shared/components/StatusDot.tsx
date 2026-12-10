import Box from '@mui/material/Box'

export type StatusDotSize = 'sm' | 'md'

interface StatusDotProps {
  /** `sm` 6px (inline badges), `md` 8px (status lines). */
  size?: StatusDotSize
  /** Pulses to signal something live; static otherwise. */
  isLive?: boolean
}

const sizes: Record<StatusDotSize, string> = {
  sm: 'size-1.5',
  md: 'size-2',
}

/** Green "online" dot; the pulse is skipped with prefers-reduced-motion. */
export function StatusDot({ size = 'md', isLive = true }: StatusDotProps) {
  return (
    <Box
      component="span"
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-full bg-success ${sizes[size]} ${isLive ? 'motion-safe:animate-pulse-ring' : ''}`}
    />
  )
}
