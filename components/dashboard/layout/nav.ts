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
  /** Route reserved for admins — secured server-side by `proxy.ts`. No item is affected for now. */
  adminOnly: boolean
}

/** Ordered list of dashboard sidebar navigation items. */
export const NAV_ITEMS: NavItem[] = [
  { href: paths.dashboard.overview, icon: HouseIcon, labelKey: 'navOverview', adminOnly: false },
  { href: paths.dashboard.apps, icon: SquaresFourIcon, labelKey: 'navApps', adminOnly: false },
  { href: paths.dashboard.users, icon: UsersIcon, labelKey: 'navUsers', adminOnly: false },
  { href: paths.dashboard.activities, icon: ClockCounterClockwiseIcon, labelKey: 'navActivities', adminOnly: false },
  { href: paths.dashboard.docs, icon: BookOpenIcon, labelKey: 'navDocs', adminOnly: false },
  { href: paths.dashboard.settings, icon: GearSixIcon, labelKey: 'navSettings', adminOnly: false },
]
