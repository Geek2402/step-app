'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { auditLogClient } from '@/lib/audit-logs/client'
import { END_USER_AUDIT_EVENT_TYPES, type AuditLog, type AuditEventType } from '@/types/audit-log'
import { formatEventType } from '@/lib/dictionaries/audit-event-labels'
import { useAppToken } from '@/contexts/app/app-token-context'
import { useUser } from '@/contexts/auth/user-context'
import { Pagination } from '@/components/ui/pagination'
import type { DateRange } from '@/components/ui/calendar'
import { DateRangePicker } from './date-range-picker'
import { EventTypeSelect } from './event-type-select'
import { ActivityLogTable } from './activity-log-table'

const PER_PAGE_OPTIONS = [5, 10, 20, 50] as const

/** Plage par défaut au chargement initial : la veille et aujourd'hui. */
function getDefaultRange(): DateRange {
  const now = new Date()
  const from = new Date(now)
  from.setDate(now.getDate() - 1)
  from.setHours(0, 0, 0, 0)
  const to = new Date(now)
  to.setHours(23, 59, 59, 999)
  return { from, to }
}

/** Page `/dashboard/activities` (une fois l'app résolue) : plage de dates, tableau et pagination des activités. */
export default function ActivityLogList() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const { app, token, reset } = useAppToken()
  const { user } = useUser()
  const accent = user?.is_admin === true ? 'admin' : 'dev'

  const [logs, setLogs] = useState<AuditLog[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState<number>(20)
  const [range, setRange] = useState<DateRange>(getDefaultRange)
  const [eventType, setEventType] = useState<AuditEventType | 'all'>('all')
  const [isLoading, setIsLoading] = useState(true)
  const [copiedLogId, setCopiedLogId] = useState<string | null>(null)

  const totalPages = Math.max(1, Math.ceil(total / perPage))

  // Reset la page à 1 quand la plage de dates ou le type d'évènement change — ajustement pendant
  // le rendu plutôt que dans un effet (évite un re-render en cascade déclenché par un `setState`
  // dans un effet).
  const [prevFilters, setPrevFilters] = useState({ range, eventType })
  if (prevFilters.range !== range || prevFilters.eventType !== eventType) {
    setPrevFilters({ range, eventType })
    setPage(1)
  }

  // Idem pour le loader : dès que les paramètres de la requête changent, on le réaffiche
  // immédiatement pendant le rendu ; le fetch et son résultat restent dans l'effet ci-dessous.
  const requestKey =
    token && app
      ? `${token}:${app.id}:${page}:${perPage}:${range.from.getTime()}:${range.to.getTime()}:${eventType}`
      : null
  const [pendingKey, setPendingKey] = useState(requestKey)
  if (requestKey !== pendingKey) {
    setPendingKey(requestKey)
    if (requestKey) setIsLoading(true)
  }

  useEffect(() => {
    if (!token || !app) return
    let cancelled = false
    auditLogClient
      .listForApp(app.id, {
        limit: perPage,
        offset: (page - 1) * perPage,
        since: range.from.toISOString(),
        until: range.to.toISOString(),
        event_type: eventType === 'all' ? undefined : eventType,
      })
      .then(({ data }) => {
        if (cancelled) return
        if (data) {
          setLogs(data.items)
          setTotal(data.total)
        }
        setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [token, app, page, perPage, range, eventType])

  const handlePerPageChange = (value: number) => {
    setPerPage(value)
    setPage(1)
  }

  const handleCopyEmail = async (log: AuditLog) => {
    if (!log.actor_email) return
    await navigator.clipboard.writeText(log.actor_email)
    setCopiedLogId(log.id)
    setTimeout(() => setCopiedLogId((current) => (current === log.id ? null : current)), 2000)
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })

  if (!app) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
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
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)' }}>
            {t.activitiesOfAppPrefix} <span style={{ overflowWrap: 'anywhere' }}>{app.name}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <EventTypeSelect
              value={eventType}
              onChange={setEventType}
              options={END_USER_AUDIT_EVENT_TYPES}
              allLabel={t.eventTypeAllLabel}
              formatLabel={(type) => formatEventType(type, lang)}
              accent={accent}
            />
            <DateRangePicker
              value={range}
              onChange={setRange}
              locale={lang}
              label={t.dateRangeLabel}
              prevMonthLabel={t.prevMonthLabel}
              nextMonthLabel={t.nextMonthLabel}
              accent={accent}
            />
          </div>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {isLoading ? (
          <div style={{ padding: '48px 0', textAlign: 'center', fontSize: '14px', color: 'var(--step-text-muted)' }}>
            {t.loadingActivities}
          </div>
        ) : logs.length === 0 ? (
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
              {t.noActivitiesTitle}
            </div>
            <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', maxWidth: '380px' }}>
              {t.noActivitiesBody}
            </div>
          </div>
        ) : (
          <ActivityLogTable
            logs={logs}
            colActor={t.colActor}
            colEventType={t.colEventType}
            colDate={t.colDate}
            systemActorLabel={t.systemActorLabel}
            formatDate={formatDate}
            formatEventType={(type) => formatEventType(type, lang)}
            copyEmailLabel={t.copyEmailLabel}
            copiedLogId={copiedLogId}
            onCopyEmail={handleCopyEmail}
          />
        )}
      </div>

      {!isLoading && logs.length > 0 && (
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
