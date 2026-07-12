import {
  HouseIcon,
  SquaresFourIcon,
  UsersIcon,
  ClockCounterClockwiseIcon,
  BookOpenIcon,
  GearSixIcon,
  type Icon,
} from '@phosphor-icons/react'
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
  { href: paths.dashboard.overview, icon: HouseIcon, labelKey: 'navOverview', adminOnly: false },
  { href: paths.dashboard.apps, icon: SquaresFourIcon, labelKey: 'navApps', adminOnly: false },
  { href: paths.dashboard.users, icon: UsersIcon, labelKey: 'navUsers', adminOnly: false },
  { href: paths.dashboard.activities, icon: ClockCounterClockwiseIcon, labelKey: 'navActivities', adminOnly: false },
  { href: paths.dashboard.docs, icon: BookOpenIcon, labelKey: 'navDocs', adminOnly: false },
  { href: paths.dashboard.settings, icon: GearSixIcon, labelKey: 'navSettings', adminOnly: false },
]
