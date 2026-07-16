import { z } from 'zod'

/**
 * Shape of an end user as returned by the backend (`EndUserRead`).
 * Represents an end user of a third-party app registered on Step (not a developer).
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
 * Registration payload (`EndUserCreate`) — POST /v1/end-users.
 */
export const endUserCreateSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
})

export type EndUserCreateValues = z.infer<typeof endUserCreateSchema>

/**
 * Update payload (`EndUserUpdate`) — PATCH /v1/end-users/{end_user_id}. All fields are optional.
 */
export const endUserUpdateSchema = z.object({
  first_name: z.string().min(1).optional(),
  last_name: z.string().min(1).optional(),
  email: z.email().optional(),
  password: z.string().min(8).optional(),
})

export type EndUserUpdateValues = z.infer<typeof endUserUpdateSchema>

/**
 * Generic pagination envelope (`Page[EndUserRead]`) — GET /v1/end-users.
 */
export const endUserPageSchema = z.object({
  items: z.array(endUserSchema),
  total: z.number().int(),
  limit: z.number().int(),
  offset: z.number().int(),
})

export type EndUserPage = z.infer<typeof endUserPageSchema>
