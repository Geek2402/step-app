import { z } from 'zod'

/**
 * Forme d'un end-user tel que renvoyé par le backend (`EndUserRead`).
 * Représente un utilisateur final d'une app tierce enregistrée sur Step (pas un développeur).
 */
export const endUserSchema = z.object({
  id: z.uuid(),
  app_id: z.uuid(),
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.email(),
  is_verified: z.boolean(),
  is_active: z.boolean(),
  first_login: z.iso.datetime({ offset: true }).nullable(),
  last_active: z.iso.datetime({ offset: true }).nullable(),
})

export type EndUser = z.infer<typeof endUserSchema>

/**
 * Payload d'inscription (`EndUserCreate`) — POST /v1/end-users.
 */
export const endUserCreateSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
})

export type EndUserCreateValues = z.infer<typeof endUserCreateSchema>

/**
 * Payload de mise à jour (`EndUserUpdate`) — PATCH /v1/end-users/{end_user_id}. Tous les champs sont optionnels.
 */
export const endUserUpdateSchema = z.object({
  first_name: z.string().min(1).optional(),
  last_name: z.string().min(1).optional(),
  email: z.email().optional(),
  password: z.string().min(8).optional(),
})

export type EndUserUpdateValues = z.infer<typeof endUserUpdateSchema>

/**
 * Enveloppe de pagination générique (`Page[EndUserRead]`) — GET /v1/end-users.
 */
export const endUserPageSchema = z.object({
  items: z.array(endUserSchema),
  total: z.number().int(),
  limit: z.number().int(),
  offset: z.number().int(),
})

export type EndUserPage = z.infer<typeof endUserPageSchema>
