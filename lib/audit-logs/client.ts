import { http, toApiError } from '@/lib/api/http'
import type { ApiErrorMessage } from '@/types/auth'
import { auditLogPageSchema, type AuditLogPage, type ActorType, type AuditEventType } from '@/types/audit-log'

interface ListAuditLogsParams {
  limit?: number
  offset?: number
  actor_type?: ActorType
  event_type?: AuditEventType
  app_id?: string
  since?: string
  until?: string
}

interface ListAppAuditLogsParams {
  limit?: number
  offset?: number
  actor_type?: ActorType
  event_type?: AuditEventType
  since?: string
  until?: string
}

/**
 * Client de lecture pour `/v1/audit-logs*`. Ne lève jamais — les erreurs sont
 * renvoyées en `{ error }` bilingue.
 */
class AuditLogClient {
  /**
   * Liste l'historique complet, tous acteurs et toutes apps confondus (admin). GET /v1/audit-logs.
   */
  async list(params: ListAuditLogsParams = {}): Promise<{ data?: AuditLogPage; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get('/audit-logs', { params })
      return { data: auditLogPageSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Liste l'historique d'une app précise, réservé à son créateur ou à un admin.
   * GET /v1/audit-logs/apps/{app_id}.
   */
  async listForApp(
    appId: string,
    params: ListAppAuditLogsParams = {}
  ): Promise<{ data?: AuditLogPage; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get(`/audit-logs/apps/${appId}`, { params })
      return { data: auditLogPageSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }
}

export const auditLogClient = new AuditLogClient()
