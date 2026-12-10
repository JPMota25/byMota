import Link, { type LinkProps } from '@mui/material/Link'

/** Safe external link: always a new tab with noopener/noreferrer (OWASP: reverse tabnabbing). */
export function ExternalLink({ className = '', ...props }: LinkProps) {
  return (
    <Link
      target="_blank"
      rel="noopener noreferrer"
      className={`text-primary underline-offset-4 hover:underline ${className}`}
      {...props}
    />
  )
}
