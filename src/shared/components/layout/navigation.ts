import type { NavItem } from '../../../router/routes'

/** Paper classes shared by the permanent and the mobile drawer. */
export const drawerPaper = 'w-64 border-r border-line bg-surface bg-none'

/** A nav item is active when both its path and its hash match the current location. */
export function isNavItemActive(item: NavItem, pathname: string, hash: string) {
  if (item.path !== pathname) return false
  return (item.hash ?? '') === hash.replace('#', '')
}
