import { useLocation, useNavigate } from 'react-router'
import { paths, type SectionId } from './routes'

/**
 * Jumps to a home section. On the home page it scrolls directly (repeated
 * clicks keep working, unlike a hash that is already set); elsewhere it
 * navigates to `/#id` and the home page scrolls on arrival.
 */
export function useSectionNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (id: SectionId) => {
    if (pathname === paths.dashboard) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    navigate({ pathname: paths.dashboard, hash: `#${id}` })
  }
}
