import { House, SquaresFour, PlusCircle, Users, ChartBar, BookOpen, type Icon } from '@phosphor-icons/react'
import { paths } from '@/paths'
import type { DictType } from '@/lib/dictionaries/dictionary'

export interface NavItem {
  href: string
  icon: Icon
  labelKey: keyof DictType['fr']['sidebar']
  /** Route réservée aux admins — sécurisée côté serveur par `proxy.ts`. Aucun item n'est concerné pour l'instant. */
  adminOnly: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { href: paths.dashboard.overview, icon: House, labelKey: 'navOverview', adminOnly: false },
  { href: paths.dashboard.apps, icon: SquaresFour, labelKey: 'navApps', adminOnly: false },
  { href: paths.dashboard.createApp, icon: PlusCircle, labelKey: 'navCreate', adminOnly: false },
  { href: paths.dashboard.users, icon: Users, labelKey: 'navUsers', adminOnly: false },
  { href: paths.dashboard.metrics, icon: ChartBar, labelKey: 'navMetrics', adminOnly: false },
  { href: paths.dashboard.docs, icon: BookOpen, labelKey: 'navDocs', adminOnly: false },
]
