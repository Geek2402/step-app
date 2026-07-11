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

const INDIGO = 'var(--step-accent-indigo)'
const AMBER = 'var(--step-accent-amber)'

/** Teinte d'un accent sur le fond card — utilisée pour les badges et l'état actif du nav. */
const tintOnCard = (color: string) => `color-mix(in oklch, ${color} 28%, var(--step-bg-card))`

/** Sidebar unique du dashboard — le contenu (accent, badge, items) s'adapte à `user.is_admin`. */
export default function DashboardSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { lang } = useLanguage()
  const { user } = useUser()
  const t = DICT[lang].sidebar

  const isAdmin = !!user?.is_admin
  const accent = isAdmin ? AMBER : INDIGO
  const accentTint = tintOnCard(accent)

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
        borderRight: '1px solid var(--step-border-default)',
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
            color: 'var(--step-text-primary-strong)',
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
                background: accentTint,
                padding: '2px 7px',
                borderRadius: 'var(--radius-sm)',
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
            color: 'var(--step-text-faint)',
            padding: '8px 12px 4px',
          }}
        >
          {isAdmin ? t.labelAdmin : t.labelDev}
        </div>
        {NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin).map((item) => {
          const isActive =
            item.href === paths.dashboard.overview
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`)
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
                borderRadius: 'var(--radius-md)',
                fontSize: '14.5px',
                fontWeight: 500,
                background: isActive ? accentTint : 'transparent',
                color: isActive ? accent : 'var(--step-text-secondary)',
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
              paddingTop: '18px',
              background: 'transparent',
              border: 'none',
              borderTop: '1px solid var(--step-border-default)',
              cursor: 'pointer',
              width: '100%',
              textAlign: 'left',
              borderRadius: 'var(--radius-md)',
            }}
            className="hover:bg-[--step-bg-input]"
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: accentTint,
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
                  color: 'var(--step-text-primary)',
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
                  color: 'var(--step-text-muted)',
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
            className="flex w-full items-center gap-2 rounded-[--radius-md] px-3 py-2 text-[13.5px] font-medium text-[--step-status-error] hover:bg-[--step-bg-input] cursor-pointer"
          >
            <SignOutIcon size={16} />
            {t.logout}
          </button>
        </PopoverContent>
      </Popover>
    </div>
  )
}