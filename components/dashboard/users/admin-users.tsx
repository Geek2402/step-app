'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { userClient } from '@/lib/user/client'
import { useUser } from '@/contexts/auth/user-context'
import type { User } from '@/types/user'
import { Pagination } from '@/components/ui/pagination'
import ButtonSpinner from '@/components/auth/button-spinner'
import {
  MagnifyingGlassIcon,
  CheckCircleIcon,
  ProhibitIcon,
  ShieldCheckIcon,
  ShieldSlashIcon,
  CopyIcon,
  CheckIcon,
} from '@phosphor-icons/react'

const PER_PAGE_OPTIONS = [10, 20, 50, 100] as const
const SEARCH_DEBOUNCE_MS = 300
const GRID_COLUMNS = '1.3fr 1.6fr 0.8fr 0.8fr 1fr'

/**
 * Admin view "User management" — full list of platform accounts (`GET /v1/users`),
 * with live search, pagination and two actions per row: activate/deactivate and
 * promote/demote admin. The logged-in admin's own account cannot deactivate itself
 * nor remove its own admin rights.
 */
export default function AdminUsers() {
  const { lang } = useLanguage()
  const t = DICT[lang].admin
  const { user: currentUser } = useUser()

  const [users, setUsers] = useState<User[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState<number>(20)
  const [isLoading, setIsLoading] = useState(true)

  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  const [updatingId, setUpdatingId] = useState<string | null>(null)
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

  const requestKey = `${page}:${perPage}:${search}`
  const [pendingKey, setPendingKey] = useState(requestKey)
  if (requestKey !== pendingKey) {
    setPendingKey(requestKey)
    setIsLoading(true)
  }

  useEffect(() => {
    let cancelled = false
    userClient.list({ search: search || undefined, limit: perPage, offset: (page - 1) * perPage }).then(({ data }) => {
      if (cancelled) return
      if (data) {
        setUsers(data.items)
        setTotal(data.total)
      }
      setIsLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [page, perPage, search])

  /** Updates the page size and resets to the first page. */
  const handlePerPageChange = (value: number) => {
    setPerPage(value)
    setPage(1)
  }

  /** Copies a user's email to the clipboard and briefly shows a "copied" indicator. */
  const handleCopyEmail = async (target: User) => {
    await navigator.clipboard.writeText(target.email)
    setCopiedEmailId(target.id)
    setTimeout(() => setCopiedEmailId((current) => (current === target.id ? null : current)), 2000)
  }

  /** Toggles a user between active/inactive, optimistic with rollback if the API fails. */
  const handleToggleActive = async (target: User) => {
    setUpdatingId(target.id)
    const previous = users
    setUsers((prev) => prev.map((u) => (u.id === target.id ? { ...u, is_active: !u.is_active } : u)))
    const { data, error } = target.is_active ? await userClient.deactivate(target.id) : await userClient.activate(target.id)
    setUpdatingId(null)
    if (error) {
      setUsers(previous)
      return
    }
    if (data) setUsers((prev) => prev.map((u) => (u.id === target.id ? data : u)))
  }

  /** Toggles a user's admin rights, optimistic with rollback if the API fails. */
  const handleToggleAdmin = async (target: User) => {
    setUpdatingId(target.id)
    const previous = users
    setUsers((prev) => prev.map((u) => (u.id === target.id ? { ...u, is_admin: !u.is_admin } : u)))
    const { data, error } = target.is_admin ? await userClient.demoteAdmin(target.id) : await userClient.promoteAdmin(target.id)
    setUpdatingId(null)
    if (error) {
      setUsers(previous)
      return
    }
    if (data) setUsers((prev) => prev.map((u) => (u.id === target.id ? data : u)))
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)', marginBottom: '20px' }}>
        {t.userMgmt}
      </div>

      <div style={{ position: 'relative', marginBottom: '20px', maxWidth: '360px' }}>
        <MagnifyingGlassIcon
          size={16}
          style={{
            position: 'absolute',
            left: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--step-text-faint)',
            pointerEvents: 'none',
          }}
        />
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder={t.usersSearchPlaceholder}
          className="step-input"
          style={{ width: '100%', paddingLeft: '38px' }}
        />
      </div>

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {isLoading ? (
          <div style={{ padding: '48px 0', textAlign: 'center', fontSize: '14px', color: 'var(--step-text-muted)' }}>
            {t.loadingUsers}
          </div>
        ) : users.length === 0 ? (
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
              {search ? t.noSearchResultsTitle : t.noUsersTitle}
            </div>
            <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', maxWidth: '380px' }}>
              {search ? t.noSearchResultsBody : t.noUsersBody}
            </div>
          </div>
        ) : (
          <div
            style={{
              background: 'var(--step-bg-card)',
              border: '1px solid var(--step-border-default)',
              borderRadius: 'var(--radius-xl)',
              padding: '8px 24px',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: GRID_COLUMNS,
                padding: '14px 4px',
                fontSize: '12px',
                letterSpacing: '0.08em',
                color: 'var(--step-text-muted)',
                borderBottom: '1px solid var(--step-border-default)',
              }}
            >
              <div>{t.colName}</div>
              <div>{t.colEmail}</div>
              <div>{t.colRole}</div>
              <div>{t.colStatus}</div>
              <div>{t.colActions}</div>
            </div>

            {users.map((u) => {
              const isSelf = u.id === currentUser?.id
              const isUpdating = updatingId === u.id
              return (
                <div
                  key={u.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: GRID_COLUMNS,
                    padding: '15px 4px',
                    fontSize: '13.5px',
                    color: 'var(--step-text-secondary)',
                    borderBottom: '1px solid var(--step-border-subtle)',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <div
                    title={`${u.first_name} ${u.last_name}`}
                    style={{
                      color: 'var(--step-text-primary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      minWidth: 0,
                    }}
                  >
                    {u.first_name} {u.last_name}
                    {isSelf && <span style={{ color: 'var(--step-text-faint)', fontWeight: 400 }}> {t.youLabel}</span>}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                    <div
                      title={u.email}
                      style={{
                        fontFamily: 'var(--font-jetbrains-mono)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        minWidth: 0,
                      }}
                    >
                      {u.email}
                    </div>
                    <button
                      type="button"
                      aria-label={t.copyEmailLabel}
                      onClick={() => handleCopyEmail(u)}
                      style={{
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '24px',
                        height: '24px',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        background: 'transparent',
                        color: copiedEmailId === u.id ? 'var(--step-status-success)' : 'var(--step-text-faint)',
                        cursor: 'pointer',
                      }}
                    >
                      {copiedEmailId === u.id ? <CheckIcon size={13} weight="bold" /> : <CopyIcon size={13} />}
                    </button>
                  </div>

                  <div style={{ fontWeight: 600, color: u.is_admin ? 'var(--step-accent-amber)' : 'var(--step-text-tertiary)' }}>
                    {u.is_admin ? t.roleAdmin : t.roleUser}
                  </div>

                  <div style={{ fontWeight: 600, color: u.is_active ? 'var(--step-status-success)' : 'var(--step-status-error)' }}>
                    {u.is_active ? t.statActif : t.statInactif}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      aria-label={u.is_active ? t.deactivateLabel : t.activateLabel}
                      title={u.is_active ? t.deactivateLabel : t.activateLabel}
                      onClick={() => handleToggleActive(u)}
                      disabled={isSelf || isUpdating}
                      style={iconButtonStyle(isSelf || isUpdating, u.is_active ? 'var(--step-status-error)' : 'var(--step-status-success)')}
                    >
                      {isUpdating ? <ButtonSpinner /> : u.is_active ? <ProhibitIcon size={15} /> : <CheckCircleIcon size={15} />}
                    </button>
                    <button
                      type="button"
                      aria-label={u.is_admin ? t.demoteAdminLabel : t.promoteAdminLabel}
                      title={u.is_admin ? t.demoteAdminLabel : t.promoteAdminLabel}
                      onClick={() => handleToggleAdmin(u)}
                      disabled={isSelf || isUpdating}
                      style={iconButtonStyle(isSelf || isUpdating, 'var(--step-accent-amber)')}
                    >
                      {u.is_admin ? <ShieldSlashIcon size={15} /> : <ShieldCheckIcon size={15} />}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {!isLoading && users.length > 0 && (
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
      )}
    </div>
  )
}

/**
 * Builds the inline style for a row action icon button.
 * @param disabled - Whether the button is disabled (dims it and swaps to a muted color).
 * @param color - The color to use when the button is enabled.
 * @returns A style object for the button.
 */
function iconButtonStyle(disabled: boolean, color: string) {
  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '30px',
    height: '30px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--step-border-strong)',
    background: 'transparent',
    color: disabled ? 'var(--step-text-faint)' : color,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    flexShrink: 0,
  } as const
}
