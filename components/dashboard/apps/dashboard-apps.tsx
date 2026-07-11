'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { appsClient } from '@/lib/apps/client'
import type { App } from '@/types/app'
import { paths } from '@/paths'
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'

const PER_PAGE_OPTIONS = [5, 10, 20, 50] as const

export default function DashboardApps() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev

  const [apps, setApps] = useState<App[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState<number>(10)
  const [isLoading, setIsLoading] = useState(true)

  const totalPages = Math.max(1, Math.ceil(total / perPage))

  useEffect(() => {
    let cancelled = false
    appsClient.list({ limit: perPage, offset: (page - 1) * perPage }).then(({ data }) => {
      if (cancelled) return
      if (data) {
        setApps(data.items)
        setTotal(data.total)
      }
      setIsLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [page, perPage])

  const handlePerPageChange = (value: number) => {
    setPerPage(value)
    setPage(1)
  }

  const getStatusLabel = (app: App) => (app.is_active ? t.statActif : t.statInactif)
  const getStatusColor = (app: App) => (app.is_active ? 'var(--step-status-success)' : 'var(--step-status-error)')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)' }}>
          {t.yourAppsTitle}
        </div>
        <Link
          href={paths.dashboard.createApp}
          className="btn-primary"
          style={{
            padding: '11px 20px',
            fontSize: '14px',
            textDecoration: 'none',
            display: 'inline-block',
          }}
        >
          {t.newApp}
        </Link>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {isLoading ? (
          <div
            style={{
              padding: '48px 0',
              textAlign: 'center',
              fontSize: '14px',
              color: 'var(--step-text-muted)',
            }}
          >
            {t.loadingApps}
          </div>
        ) : apps.length === 0 ? (
          <div
            className="step-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              padding: '56px 24px',
              gap: '8px',
            }}
          >
            <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-text-primary)' }}>
              {t.noAppsTitle}
            </div>
            <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', maxWidth: '380px' }}>
              {t.noAppsBody}
            </div>
            <Link
              href={paths.dashboard.createApp}
              className="btn-primary"
              style={{
                marginTop: '14px',
                padding: '11px 20px',
                fontSize: '14px',
                textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              {t.newApp}
            </Link>
          </div>
        ) : (
          apps.map((app) => (
            <div
              key={app.id}
              className="step-card"
              style={{
                padding: '22px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', minWidth: 0 }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'color-mix(in oklch, var(--step-accent-indigo) 28%, var(--step-bg-card))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '17px',
                    fontWeight: 700,
                    color: 'var(--step-accent-indigo)',
                    flexShrink: 0,
                  }}
                >
                  {app.name.charAt(0).toUpperCase()}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      color: 'var(--step-text-primary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {app.name}
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      color: 'var(--step-text-muted)',
                      fontFamily: 'var(--font-jetbrains-mono)',
                      marginTop: '3px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {app.token_prefix}••••••••
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                  flexWrap: 'wrap',
                  flexShrink: 0,
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '12.5px', color: 'var(--step-text-muted)' }}>{t.statusLabel}</div>
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: getStatusColor(app),
                      marginTop: '2px',
                    }}
                  >
                    {getStatusLabel(app)}
                  </div>
                </div>
                <button
                  style={{
                    border: '1px solid var(--step-border-strong)',
                    color: 'var(--step-text-secondary)',
                    padding: '9px 16px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '13.5px',
                    cursor: 'pointer',
                    background: 'transparent',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {t.settings}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {!isLoading && apps.length > 0 && (
        <div
          style={{
            position: 'sticky',
            bottom: 0,
            zIndex: 5,
            marginTop: '20px',
            padding: '16px 4px 4px',
            background: 'var(--step-bg-base)',
            borderTop: '1px solid var(--step-border-default)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '13px', color: 'var(--step-text-tertiary)' }}>{t.perPageLabel}</span>
            <select
              value={perPage}
              onChange={(e) => handlePerPageChange(Number(e.target.value))}
              className="step-input"
              style={{ padding: '6px 10px', fontSize: '13px', width: 'auto', cursor: 'pointer' }}
            >
              {PER_PAGE_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              type="button"
              aria-label={t.prevPage}
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--step-border-strong)',
                background: 'transparent',
                color: page <= 1 ? 'var(--step-text-faint)' : 'var(--step-text-secondary)',
                cursor: page <= 1 ? 'not-allowed' : 'pointer',
              }}
            >
              <CaretLeftIcon size={16} weight="bold" />
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13.5px',
                color: 'var(--step-text-secondary)',
                fontFamily: 'var(--font-jetbrains-mono)',
              }}
            >
              <span
                style={{
                  background: 'var(--step-gradient-primary)',
                  color: 'var(--step-bg-base)',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-md)',
                  padding: '4px 10px',
                }}
              >
                {page}
              </span>
              <span>/ {totalPages}</span>
            </div>

            <button
              type="button"
              aria-label={t.nextPage}
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--step-border-strong)',
                background: 'transparent',
                color: page >= totalPages ? 'var(--step-text-faint)' : 'var(--step-text-secondary)',
                cursor: page >= totalPages ? 'not-allowed' : 'pointer',
              }}
            >
              <CaretRightIcon size={16} weight="bold" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
