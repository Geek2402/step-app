import { z } from 'zod'

/**
 * Who triggered an audit event (`ActorType`).
 */
export const actorTypeSchema = z.enum(['user', 'end_user', 'app', 'system'])

export type ActorType = z.infer<typeof actorTypeSchema>

/**
 * Full catalog of events tracked in the AuditLog (`AuditEventType`).
 * Used to validate responses and to populate the search filters.
 */
export const auditEventTypeSchema = z.enum([
  'user_registered',
  'user_login_failed',
  'user_otp_requested',
  'user_otp_verify_failed',
  'user_login_success',
  'user_logout',
  'user_password_reset_requested',
  'user_password_reset_failed',
  'user_password_reset_completed',
  'user_read',
  'user_list',
  'user_updated',
  'user_deleted',
  'user_activated',
  'user_deactivated',
  'user_promoted_admin',
  'user_demoted_admin',
  'end_user_registered',
  'end_user_login_failed',
  'end_user_otp_requested',
  'end_user_otp_verify_failed',
  'end_user_login_success',
  'end_user_logout',
  'end_user_password_reset_requested',
  'end_user_password_reset_failed',
  'end_user_password_reset_completed',
  'end_user_read',
  'end_user_list',
  'end_user_updated',
  'end_user_deleted',
  'end_user_activated',
  'end_user_deactivated',
  'app_created',
  'app_read',
  'app_list',
  'app_updated',
  'app_deleted',
  'app_activated',
  'app_deactivated',
  'app_token_rotated',
  'app_token_invalid',
  'rate_limit_triggered',
  'access_denied',
  'audit_log_list',
])

export type AuditEventType = z.infer<typeof auditEventTypeSchema>

/**
 * Subset of `AuditEventType` excluding `end_user_*` events (end users of third-party apps,
 * actor_type `end_user`) — since the backend does not expose an `actor_type != x` filter,
 * this exclusion is done here, on the proposed event catalog side. Used to populate the
 * event-type filter of the admin "Platform users logs" view.
 */
export const SYSTEM_AUDIT_EVENT_TYPES = auditEventTypeSchema.options.filter(
  (eventType) => !eventType.startsWith('end_user_')
)

/**
 * Subset of `AuditEventType` concerning only the end users of an app (`end_user_*`).
 * Used to populate the event-type filter of the "logs of an app's users" view
 * (`ActivityLogList`), as opposed to the logs of the platform's own accounts.
 */
export const END_USER_AUDIT_EVENT_TYPES = auditEventTypeSchema.options.filter((eventType) =>
  eventType.startsWith('end_user_')
)

/**
 * Shape of an audit entry as returned by the backend (`AuditLogRead`).
 */
export const auditLogSchema = z.object({
  id: z.uuid(),
  actor_type: actorTypeSchema,
  actor_id: z.uuid().nullable(),
  actor_email: z.string().nullable(),
  app_id: z.uuid().nullable(),
  event_type: auditEventTypeSchema,
  event_metadata: z.record(z.string(), z.unknown()),
  created_at: z.iso.datetime({ offset: true }),
})

export type AuditLog = z.infer<typeof auditLogSchema>

/**
 * Generic pagination envelope (`Page[AuditLogRead]`) — GET /v1/audit-logs and
 * GET /v1/audit-logs/apps/{app_id}.
 */
export const auditLogPageSchema = z.object({
  items: z.array(auditLogSchema),
  total: z.number().int(),
  limit: z.number().int(),
  offset: z.number().int(),
})

export type AuditLogPage = z.infer<typeof auditLogPageSchema>
