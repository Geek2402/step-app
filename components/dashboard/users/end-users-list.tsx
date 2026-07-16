'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { endUsersClient } from '@/lib/end-users/client'
import type { EndUser } from '@/types/end-user'
import { useAppToken } from '@/contexts/app/app-token-context'
import { useUser } from '@/contexts/auth/user-context'
import { Pagination } from '@/components/ui/pagination'
import { EndUsersSearch } from './end-users-search'
import { EndUsersTable } from './end-users-table'

const PER_PAGE_OPTIONS = [80, 150, 200] as const
const SEARCH_DEBOUNCE_MS = 300

/** `/dashboard/users` page (once the app is resolved): live search, table, and pagination for end-users. */
export default function EndUsersList() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const { app, token, reset } = useAppToken()
  const { user } = useUser()
  const accent = user?.is_admin === true ? 'admin' : 'dev'

  const [endUsers, setEndUsers] = useState<EndUser[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState<number>(80)
  const [isLoading, setIsLoading] = useState(true)

  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  const [copiedEmailId, setCopiedEmailId] = useState<string | null>(null)

  const totalPages = Math.max(1, Math.ceil(total / perPage))

  useEffect(() => {
    const handle = setTimeout(() => setSearch(searchInput.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(handle)
  }, [searchInput])

  // Reset the page to 1 when the search changes — adjustment during render rather than
  // in an effect (avoids a cascading re-render triggered by a `setState` inside an effect).
  const [prevSearch, setPrevSearch] = useState(search)
  if (search !== prevSearch) {
    setPrevSearch(search)
    setPage(1)
  }

  // Same for the loader: as soon as the request parameters change, it is shown again
  // immediately during render; the fetch and its result stay in the effect below.
  const requestKey = token ? `${token}:${page}:${perPage}:${search}` : null
  const [pendingKey, setPendingKey] = useState(requestKey)
  if (requestKey !== pendingKey) {
    setPendingKey(requestKey)
    if (requestKey) setIsLoading(true)
  }

  useEffect(() => {
    if (!token) return
    let cancelled = false
    endUsersClient
      .list(token, { limit: perPage, offset: (page - 1) * perPage, search: search || undefined })
      .then(({ data }) => {
        if (cancelled) return
        if (data) {
          setEndUsers(data.items)
          setTotal(data.total)
        }
        setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [token, page, perPage, search])

  /** Updates the page size and resets to the first page. */
  const handlePerPageChange = (value: number) => {
    setPerPage(value)
    setPage(1)
  }

  /** Copies an end-user's email to the clipboard and briefly shows a "copied" indicator. */
  const handleCopyEmail = async (endUser: EndUser) => {
    await navigator.clipboard.writeText(endUser.email)
    setCopiedEmailId(endUser.id)
    setTimeout(() => setCopiedEmailId((current) => (current === endUser.id ? null : current)), 2000)
  }

  /**
   * Formats an ISO date string for display in the current language, or a "never" label if null.
   * @param iso - The ISO date string, or `null`.
   * @returns The localized, formatted date string.
   */
  const formatDate = (iso: string | null) => {
    if (!iso) return t.neverLabel
    return new Date(iso).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  /** Returns the localized active/inactive label for an end-user. */
  const statusLabel = (endUser: EndUser) => (endUser.is_active ? t.statActif : t.statInactif)

  if (!app) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
      <div style={{ marginBottom: '28px' }}>
        <button
          type="button"
          onClick={reset}
          style={{
            display: 'inline-block',
            fontSize: '13.5px',
            fontWeight: 500,
            color: 'var(--step-text-secondary)',
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            marginBottom: '10px',
          }}
        >
          {t.changeApp}
        </button>
        <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)' }}>
          {t.usersOfAppPrefix} <span style={{ overflowWrap: 'anywhere' }}>{app.name}</span>
        </div>
      </div>

      <EndUsersSearch value={searchInput} onChange={setSearchInput} placeholder={t.searchPlaceholder} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {isLoading ? (
          <div style={{ padding: '48px 0', textAlign: 'center', fontSize: '14px', color: 'var(--step-text-muted)' }}>
            {t.loadingEndUsers}
          </div>
        ) : endUsers.length === 0 ? (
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
              {search ? t.noSearchResultsTitle : t.noEndUsersTitle}
            </div>
            <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', maxWidth: '380px' }}>
              {search ? t.noSearchResultsBody : t.noEndUsersBody}
            </div>
          </div>
        ) : (
          <EndUsersTable
            endUsers={endUsers}
            colName={t.colName}
            colEmail={t.colEmail}
            colFirstSeen={t.colFirstSeen}
            colLastActive={t.colLastActive}
            colStatus={t.colStatus}
            statusLabel={statusLabel}
            formatDate={formatDate}
            copyEmailLabel={t.copyEmailLabel}
            copiedEmailId={copiedEmailId}
            onCopyEmail={handleCopyEmail}
          />
        )}
      </div>

      {!isLoading && endUsers.length > 0 && (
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
          accent={accent}
        />
      )}
    </div>
  )
}