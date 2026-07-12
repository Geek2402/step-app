import { z } from 'zod'

/**
 * Forme d'une app telle que renvoyée par le backend (`AppRead`).
 */
export const appSchema = z.object({
  id: z.uuid(),
  owner_id: z.uuid(),
  name: z.string().min(1),
  token_prefix: z.string(),
  frontend_url: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.iso.datetime({ offset: true }),
})

export type App = z.infer<typeof appSchema>

/**
 * Forme d'une app juste après création ou rotation de token (`AppCreated`).
 * `token` est le secret en clair, montré une seule fois — jamais stocké côté client.
 */
export const appCreatedSchema = appSchema.extend({
  token: z.string().min(1),
})

export type AppCreated = z.infer<typeof appCreatedSchema>

/**
 * Payload de création (`AppCreate`) — POST /v1/apps.
 */
export const appCreateSchema = z.object({
  name: z.string().min(1),
  frontend_url: z.union([z.url(), z.literal('')]).optional(),
})

export type AppCreateValues = z.infer<typeof appCreateSchema>

/**
 * Payload de mise à jour (`AppUpdate`) — PATCH /v1/apps/{app_id}. Tous les champs sont optionnels.
 */
export const appUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  frontend_url: z.string().optional(),
})

export type AppUpdateValues = z.infer<typeof appUpdateSchema>

/**
 * Enveloppe de pagination générique (`Page[AppRead]`) — GET /v1/apps.
 */
export const appPageSchema = z.object({
  items: z.array(appSchema),
  total: z.number().int(),
  limit: z.number().int(),
  offset: z.number().int(),
})

export type AppPage = z.infer<typeof appPageSchema>

/**
 * Payload du formulaire de recherche d'une app par son token (`X-App-Token`) — page
 * `/dashboard/users`, avant de basculer sur la liste des end-users de cette app.
 */
export const appTokenLookupSchema = z.object({
  token: z.string().min(1),
})

export type AppTokenLookupValues = z.infer<typeof appTokenLookupSchema>
