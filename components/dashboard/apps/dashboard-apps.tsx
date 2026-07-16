'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/app/providers'
import { useUser } from '@/contexts/auth/user-context'
import { DICT } from '@/lib/dictionaries/dictionary'
import { appsClient } from '@/lib/apps/client'
import type { App } from '@/types/app'
import { paths } from '@/paths'
import { Pagination } from '@/components/ui/pagination'
import { AppCard } from './app-card'
import { DeleteAppDialog } from './delete-app-dialog'

const PER_PAGE_OPTIONS = [5, 10, 20, 50] as const

/**
 * Page `/dashboard/apps` — paginated list of the current developer's apps
 * (or, for an admin, their own apps too), with create/edit/delete actions.
 */
export default function DashboardApps() {
  const { lang } = useLanguage()
  const { user } = useUser()
  const t = DICT[lang].dev
  const isAdmin = user?.is_admin === true
  const primaryBtnClass = isAdmin ? 'btn-primary-admin' : 'btn-primary'

  const [apps, setApps] = useState<App[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState<number>(10)
  const [isLoading, setIsLoading] = useState(true)

  const [deleteTarget, setDeleteTarget] = useState<App | null>(null)

  const totalPages = Math.max(1, Math.ceil(total / perPage))

  useEffect(() => {
    let cancelled = false
    const mine = isAdmin ? { mine: true } : {}
    appsClient.list({ ...mine, limit: perPage, offset: (page - 1) * perPage }).then(({ data }) => {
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
  }, [page, perPage, isAdmin])

  /** Refreshes the current page from GET /v1/apps (called after a deletion). */
  const refetchApps = async () => {
    const mine = isAdmin ? { mine: true } : {}
    const { data } = await appsClient.list({ ...mine, limit: perPage, offset: (page - 1) * perPage })
    if (!data) return
    setApps(data.items)
    setTotal(data.total)
  }

  /** Updates the page size and resets pagination to the first page. */
  const handlePerPageChange = (value: number) => {
    setPerPage(value)
    setPage(1)
  }

  /** Returns the localized status label ("Active"/"Inactive") for an app. */
  const getStatusLabel = (app: App) => (app.is_active ? t.statActif : t.statInactif)
  /** Returns the status color token for an app depending on its active state. */
  const getStatusColor = (app: App) => (app.is_active ? 'var(--step-status-success)' : 'var(--step-status-error)')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)' }}>
          {t.yourAppsTitle}
        </div>
        <Link
          href={paths.dashboard.createApp}
          className={primaryBtnClass}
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
              className={primaryBtnClass}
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
            <AppCard
              key={app.id}
              app={app}
              statusCaption={t.statusLabel}
              statusText={getStatusLabel(app)}
              statusColor={getStatusColor(app)}
              settingsLabel={t.settings}
              deleteLabel={t.deleteApp}
              onDelete={setDeleteTarget}
            />
          ))
        )}
      </div>

      {!isLoading && apps.length > 0 && (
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
          accent={isAdmin ? 'admin' : 'dev'}
        />
      )}

      <DeleteAppDialog
        key={deleteTarget?.id ?? 'none'}
        app={deleteTarget}
        lang={lang}
        title={t.deleteConfirmTitle}
        bodyPrefix={t.deleteConfirmBody}
        warning={t.deleteConfirmWarning}
        cancelLabel={t.cancel}
        confirmLabel={t.confirmDelete}
        submittingLabel={t.deletingApp}
        successLabel={t.deleteSuccess}
        onCancel={() => setDeleteTarget(null)}
        onDeleted={() => {
          setDeleteTarget(null)
          refetchApps()
        }}
      />
    </div>
  )
}
