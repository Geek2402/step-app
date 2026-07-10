'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { useUser } from '@/contexts/auth/user-context'
import { authClient } from '@/lib/auth/client'
import { paths } from '@/paths'
import { NAV_ITEMS } from './nav'
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'
import LangToggle from '@/components/ui/lang-toggle'
import { SignOutIcon } from '@phosphor-icons/react'

const INDIGO = 'oklch(68% 0.19 275)'
const AMBER = 'oklch(65% 0.18 30)'

/** Sidebar unique du dashboard — le contenu (accent, badge, items) s'adapte à `user.is_admin`. */
export default function DashboardSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { lang } = useLanguage()
  const { user } = useUser()
  const t = DICT[lang].sidebar

  const isAdmin = !!user?.is_admin
  const accent = isAdmin ? AMBER : INDIGO

  const displayName = user ? `${user.first_name} ${user.last_name}` : ''
  const initials = user ? `${user.first_name[0] ?? ''}${user.last_name[0] ?? ''}`.toUpperCase() : ''

  async function handleLogout() {
    await authClient.logout()
    router.push(paths.auth.signIn)
  }

  return (
    <div
      style={{
        width: '240px',
        flexShrink: 0,
        borderRight: '1px solid oklch(20% 0.01 264)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px',
        gap: '28px',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      {/* Logo + badge */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px' }}>
        <Link
          href={paths.root}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontWeight: 700,
            fontSize: '19px',
            color: 'oklch(97% 0.01 264)',
            textDecoration: 'none',
          }}
        >
          <Image src="/image/logo/icon.svg" alt="" width={24} height={24} priority />
          Step
          {isAdmin && (
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                color: AMBER,
                background: 'oklch(24% 0.06 30)',
                padding: '2px 7px',
                borderRadius: '5px',
                marginLeft: '2px',
              }}
            >
              {t.adminBadge}
            </span>
          )}
        </Link>
        <LangToggle size="sm" />
      </div>

      {/* Nav */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <div
          style={{
            fontSize: '11px',
            letterSpacing: '0.08em',
            color: 'oklch(45% 0.02 264)',
            padding: '8px 12px 4px',
          }}
        >
          {isAdmin ? t.labelAdmin : t.labelDev}
        </div>
        {NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin).map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '8px',
                fontSize: '14.5px',
                fontWeight: 500,
                background: isActive ? (isAdmin ? 'oklch(24% 0.06 30)' : 'oklch(24% 0.05 275)') : 'transparent',
                color: isActive ? accent : 'oklch(70% 0.02 264)',
                textDecoration: 'none',
                cursor: 'pointer',
              }}
            >
              <Icon size={18} weight={isActive ? 'fill' : 'regular'} />
              {t[item.labelKey]}
            </Link>
          )
        })}
      </div>

      {/* User footer */}
      <Popover>
        <PopoverTrigger asChild>
          <button
            style={{
              marginTop: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 12px',
              borderTop: '1px solid oklch(20% 0.01 264)',
              paddingTop: '18px',
              background: 'transparent',
              border: 'none',
              borderTopStyle: 'solid',
              borderTopWidth: '1px',
              borderTopColor: 'oklch(20% 0.01 264)',
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
              borderRadius: '8px',
            }}
            className="hover:bg-[--step-bg-input]"
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: isAdmin ? 'oklch(30% 0.06 30)' : 'oklch(30% 0.05 275)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '13px',
                fontWeight: 700,
                color: accent,
                flexShrink: 0,
              }}
            >
              {initials}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  fontSize: '13.5px',
                  fontWeight: 600,
                  color: 'oklch(92% 0.01 264)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {displayName}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: 'oklch(50% 0.02 264)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {user?.email}
              </div>
            </div>
          </button>
        </PopoverTrigger>
        <PopoverContent>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-[--radius-md] px-3 py-2 text-[13.5px] font-medium text-[oklch(80%_0.16_30)] hover:bg-[--step-bg-input] cursor-pointer"
          >
            <SignOutIcon size={16} />
            {t.logout}
          </button>
        </PopoverContent>
      </Popover>
    </div>
  )
}
