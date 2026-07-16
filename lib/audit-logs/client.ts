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
 * Read client for `/v1/audit-logs*`. Never throws — errors are
 * returned as a bilingual `{ error }`.
 */
class AuditLogClient {
  /**
   * Lists the full history, across all actors and all apps combined (admin). GET /v1/audit-logs.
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
   * Lists the history of a specific app, restricted to its creator or an admin.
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
