import type { IconName } from '../../../shared/constants/icons'
import type { Localized } from '../../../shared/i18n/context'

export interface Profile {
  name: string
  /** Profile photo (https only); falls back to initials when empty or unavailable. */
  avatarUrl?: string
  role: Localized
  summary: Localized
  location: Localized
  timezone: string
  languages: Localized
}

export interface Stat {
  id: string
  /** Number shown big; a trailing `+` is drawn in the accent color. */
  value: string
  label: Localized
}

export type ArchNodeId = 'turnstile' | 'face' | 'pos' | 'api' | 'microservices' | 'hangfire' | 'rabbitmq' | 'sql'

export interface ArchNode {
  id: ArchNodeId
  label: Localized
  detail: Localized
  icon: IconName
  /** Entry point of the flow: drawn with an accent border. */
  isEntry?: boolean
}

export type ArchLayerId = 'devices' | 'services' | 'messaging' | 'data'

export interface ArchLayer {
  id: ArchLayerId
  title: Localized
  nodes: ArchNode[]
}

export interface ErpModule {
  id: string
  name: Localized
  description: Localized
  icon: IconName
}

export interface SkillGroup {
  id: string
  title: Localized
  /** Main tools of the group, highlighted. */
  core: string[]
  /** Plain strings are proper names; `{ pt, en }` for words that translate. */
  other: (string | Localized)[]
}

export interface Experience {
  id: string
  company: string
  role: Localized
  period: Localized
  current: boolean
  description: Localized
  tags: string[]
}

export interface Principle {
  id: string
  title: Localized
  description: Localized
}
