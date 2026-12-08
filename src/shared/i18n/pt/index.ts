import { dashboard } from './dashboard'
import { labs } from './labs'
import { topbar } from './layout'
import { notFound } from './notFound'

/** Source dictionary. Every en/ file is typed from it: a missing key is a compile error. */
export const pt = { topbar, dashboard, labs, notFound }

export type Dictionary = typeof pt
