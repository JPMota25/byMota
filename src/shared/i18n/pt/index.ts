import { dashboard } from './dashboard'
import { labs } from './labs'
import { footer, topbar } from './layout'
import { notFound } from './notFound'

/** Source dictionary. Every en/ file is typed from it: a missing key is a compile error. */
export const pt = { topbar, footer, dashboard, labs, notFound }

export type Dictionary = typeof pt
