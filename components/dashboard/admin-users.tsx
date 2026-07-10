'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { DEV_USERS } from '@/lib/mock-data'
import type { UserData } from '@/lib/types'

export default function AdminUsers() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin

  const [users, setUsers] = useState<UserData[]>(
    DEV_USERS.map((u) => ({ ...u }))
  )

  const toggleBlock = (idx: number) => {
    setUsers((prev) =>
      prev.map((u, i) => {
        if (i !== idx) return u
        const blocked = !u.blocked
        return { ...u, blocked, status: blocked ? 'blocked' : 'active' }
      })
    )
  }

  const deleteUser = (idx: number) => {
    setUsers((prev) => prev.filter((_, i) => i !== idx))
  }

  const getStatusLabel = (u: UserData) => (u.blocked ? t.statBloque : t.statActif)
  const getStatusColor = (u: UserData) =>
    u.blocked ? 'oklch(65% 0.18 30)' : 'oklch(70% 0.15 145)'

  return (
    <div>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'oklch(97% 0.01 264)', marginBottom: '28px' }}>
        {t.userMgmt}
      </div>
      <div
        style={{
          background: '#0e0f16',
          border: '1px solid oklch(20% 0.01 264)',
          borderRadius: '14px',
          padding: '8px 24px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr 1fr 0.8fr',
            padding: '14px 4px',
            fontSize: '12px',
            color: 'oklch(50% 0.02 264)',
            borderBottom: '1px solid oklch(20% 0.01 264)',
          }}
        >
          <div>{t.colEmail}</div>
          <div>{t.colApp}</div>
          <div>{t.colJoined}</div>
          <div>{t.colStatus}</div>
          <div>{t.colActions}</div>
        </div>
        {users.map((u, i) => (
          <div
            key={u.email}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr 1fr 1fr 0.8fr',
              padding: '15px 4px',
              fontSize: '13.5px',
              color: 'oklch(85% 0.01 264)',
              borderBottom: '1px solid oklch(16% 0.01 264)',
              alignItems: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>{u.email}</div>
            <div style={{ color: 'oklch(65% 0.02 264)' }}>{u.app}</div>
            <div style={{ color: 'oklch(55% 0.02 264)' }}>{u.joined}</div>
            <div style={{ color: getStatusColor(u) }}>{getStatusLabel(u)}</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => toggleBlock(i)}
                style={{
                  cursor: 'pointer',
                  fontSize: '12.5px',
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: '1px solid oklch(30% 0.01 264)',
                  color: 'oklch(80% 0.01 264)',
                  background: 'transparent',
                }}
              >
                {u.blocked ? t.debloquer : t.bloquer}
              </button>
              <button
                onClick={() => deleteUser(i)}
                style={{
                  cursor: 'pointer',
                  fontSize: '12.5px',
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: '1px solid oklch(35% 0.1 30)',
                  color: 'oklch(65% 0.18 30)',
                  background: 'transparent',
                }}
              >
                {t.delete}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
