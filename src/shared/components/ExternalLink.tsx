import type { AnchorHTMLAttributes } from 'react'

/** Safe external link: always a new tab with noopener/noreferrer (OWASP: reverse tabnabbing). */
export function ExternalLink({ className = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`text-primary underline-offset-4 hover:underline ${className}`}
      {...props}
    />
  )
}
