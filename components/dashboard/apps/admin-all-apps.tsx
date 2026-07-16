'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { appsClient } from '@/lib/apps/client'
import { userClient } from '@/lib/user/client'
import type { App } from '@/types/app'
import { Pagination } from '@/components/ui/pagination'
import { getAppIconAccent } from './app-icon-accent'
import ButtonSpinner from '@/components/auth/button-spinner'

const PER_PAGE_OPTIONS = [5, 10, 20, 50] as const

/** Props for {@link AdminAllApps}. */
export interface AdminAllAppsProps {
  /** Live search term by app name (debounced by the parent). */
  search: string
}

/**
 * Admin view "All apps" — full list of platform apps (`GET /v1/apps`),
 * with each app's owner email and a single possible action: activate/deactivate.
 */
export function AdminAllApps({ search }: AdminAllAppsProps) {
  const { lang } = useLanguage()
  const t = DICT[lang].admin

  const [apps, setApps] = useState<App[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState<number>(10)
  const [isLoading, setIsLoading] = useState(true)

  const [ownerEmails, setOwnerEmails] = useState<Record<string, string>>({})
  const [togglingId, setTogglingId] = useState<string | null>(null)

  const totalPages = Math.max(1, Math.ceil(total / perPage))

  // Reset the page to 1 when the search changes — adjustment during render rather than
  // in an effect (avoids a cascading re-render triggered by a `setState` inside an effect).
  const [prevSearch, setPrevSearch] = useState(search)
  if (search !== prevSearch) {
    setPrevSearch(search)
    setPage(1)
  }

  const requestKey = `${page}:${perPage}:${search}`
  const [pendingKey, setPendingKey] = useState(requestKey)
  if (requestKey !== pendingKey) {
    setPendingKey(requestKey)
    setIsLoading(true)
  }

  useEffect(() => {
    let cancelled = false
    appsClient.list({ search: search || undefined, limit: perPage, offset: (page - 1) * perPage }).then(({ data }) => {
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
  }, [page, perPage, search])

  // Resolves the email of the owners of the displayed apps, once per owner_id.
  useEffect(() => {
    const missingIds = [...new Set(apps.map((app) => app.owner_id))].filter((id) => !(id in ownerEmails))
    if (missingIds.length === 0) return
    let cancelled = false
    Promise.all(
      missingIds.map(async (ownerId) => {
        const { data } = await userClient.get(ownerId)
        return [ownerId, data?.email ?? null] as const
      })
    ).then((entries) => {
      if (cancelled) return
      setOwnerEmails((prev) => {
        const next = { ...prev }
        for (const [ownerId, email] of entries) {
          if (email) next[ownerId] = email
        }
        return next
      })
    })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apps])

  /** Updates the page size and resets pagination to the first page. */
  const handlePerPageChange = (value: number) => {
    setPerPage(value)
    setPage(1)
  }

  /** Returns the localized status label ("Active"/"Deactivated") for an app. */
  const getStatusLabel = (app: App) => (app.is_active ? t.statActive : t.statDesactivee)
  /** Returns the status color token for an app depending on its active state. */
  const getStatusColor = (app: App) => (app.is_active ? 'var(--step-status-success)' : 'var(--step-status-error)')

  /** Toggles the app between active/inactive, optimistic with rollback if the API fails. */
  const handleToggleActive = async (app: App) => {
    setTogglingId(app.id)
    const previous = apps
    setApps((prev) => prev.map((a) => (a.id === app.id ? { ...a, is_active: !a.is_active } : a)))
    const { data, error } = app.is_active ? await appsClient.deactivate(app.id) : await appsClient.activate(app.id)
    setTogglingId(null)
    if (error) {
      setApps(previous)
      return
    }
    if (data) setApps((prev) => prev.map((a) => (a.id === app.id ? data : a)))
  }

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', fontSize: '14px', color: 'var(--step-text-muted)' }}>
        {t.loadingApps}
      </div>
    )
  }

  if (apps.length === 0) {
    return (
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
          {search ? t.noSearchResultsTitle : t.noAppsTitle}
        </div>
        <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', maxWidth: '380px' }}>
          {search ? t.noSearchResultsBody : t.noAppsBody}
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {apps.map((app) => {
          const accent = getAppIconAccent(app.name)
          const ownerEmail = ownerEmails[app.owner_id]
          return (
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
                    background: `color-mix(in oklch, ${accent} 28%, var(--step-bg-card))`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '17px',
                    fontWeight: 700,
                    color: accent,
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
                    {t.owner} : {ownerEmail ?? t.unknownOwner}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', flexShrink: 0 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '12.5px', color: 'var(--step-text-muted)' }}>{t.statusLabel}</div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: getStatusColor(app), marginTop: '2px' }}>
                    {getStatusLabel(app)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleActive(app)}
                  disabled={togglingId === app.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    cursor: togglingId === app.id ? 'not-allowed' : 'pointer',
                    fontSize: '13px',
                    fontWeight: 600,
                    padding: '9px 16px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--step-border-strong)',
                    color: 'var(--step-text-secondary)',
                    background: 'transparent',
                    opacity: togglingId === app.id ? 0.7 : 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {togglingId === app.id ? <ButtonSpinner /> : app.is_active ? t.desactiver : t.activer}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        perPage={perPage}
        perPageOptions={PER_PAGE_OPTIONS}
        perPageLabel={t.perPageLabel}
        prevLabel={t.prevPage}
        nextLabel={t.nextPage}
        onPageChange={setPage}
        onPerPageChange={handlePerPageChange}
        accent="admin"
      />
    </div>
  )
}
