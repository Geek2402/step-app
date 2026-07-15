import { z } from 'zod'

/**
 * Qui a déclenché un évènement d'audit (`ActorType`).
 */
export const actorTypeSchema = z.enum(['user', 'end_user', 'app', 'system'])

export type ActorType = z.infer<typeof actorTypeSchema>

/**
 * Catalogue complet des évènements tracés dans l'AuditLog (`AuditEventType`).
 * Utilisé pour valider les réponses et pour peupler les filtres de recherche.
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
 * Sous-ensemble de `AuditEventType` excluant les évènements `end_user_*` (utilisateurs finaux
 * des apps tierces, actor_type `end_user`) — le backend n'exposant pas de filtre `actor_type != x`,
 * cette exclusion se fait ici, côté catalogue d'évènements proposés. Utilisé pour peupler le
 * filtre de type d'évènement de la vue admin "Logs des utilisateurs de la plateforme".
 */
export const SYSTEM_AUDIT_EVENT_TYPES = auditEventTypeSchema.options.filter(
  (eventType) => !eventType.startsWith('end_user_')
)

/**
 * Sous-ensemble de `AuditEventType` concernant uniquement les end-users d'une app (`end_user_*`).
 * Utilisé pour peupler le filtre de type d'évènement de la vue "logs des utilisateurs d'une app"
 * (`ActivityLogList`), par opposition aux logs des comptes de la plateforme elle-même.
 */
export const END_USER_AUDIT_EVENT_TYPES = auditEventTypeSchema.options.filter((eventType) =>
  eventType.startsWith('end_user_')
)

/**
 * Forme d'une entrée d'audit telle que renvoyée par le backend (`AuditLogRead`).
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
 * Enveloppe de pagination générique (`Page[AuditLogRead]`) — GET /v1/audit-logs et
 * GET /v1/audit-logs/apps/{app_id}.
 */
export const auditLogPageSchema = z.object({
  items: z.array(auditLogSchema),
  total: z.number().int(),
  limit: z.number().int(),
  offset: z.number().int(),
})

export type AuditLogPage = z.infer<typeof auditLogPageSchema>
