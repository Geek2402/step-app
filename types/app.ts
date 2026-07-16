import { z } from 'zod'

/**
 * Shape of an app as returned by the backend (`AppRead`).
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
 * Shape of an app right after creation or token rotation (`AppCreated`).
 * `token` is the plaintext secret, shown only once — never stored client-side.
 */
export const appCreatedSchema = appSchema.extend({
  token: z.string().min(1),
})

export type AppCreated = z.infer<typeof appCreatedSchema>

/**
 * Creation payload (`AppCreate`) — POST /v1/apps.
 */
export const appCreateSchema = z.object({
  name: z.string().min(1),
  frontend_url: z.union([z.url(), z.literal('')]).optional(),
})

export type AppCreateValues = z.infer<typeof appCreateSchema>

/**
 * Update payload (`AppUpdate`) — PATCH /v1/apps/{app_id}. All fields are optional.
 */
export const appUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  frontend_url: z.string().optional(),
})

export type AppUpdateValues = z.infer<typeof appUpdateSchema>

/**
 * Generic pagination envelope (`Page[AppRead]`) — GET /v1/apps.
 */
export const appPageSchema = z.object({
  items: z.array(appSchema),
  total: z.number().int(),
  limit: z.number().int(),
  offset: z.number().int(),
})

export type AppPage = z.infer<typeof appPageSchema>

/**
 * Payload of the form for looking up an app by its token (`X-App-Token`) — `/dashboard/users`
 * page, before switching to the list of that app's end users.
 */
export const appTokenLookupSchema = z.object({
  token: z.string().min(1),
})

export type AppTokenLookupValues = z.infer<typeof appTokenLookupSchema>
