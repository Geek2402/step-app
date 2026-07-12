import { z } from 'zod'

/**
 * Forme d'un utilisateur telle que renvoyée par le backend (`UserRead`).
 * Représente un développeur (compte plateforme), pas un end-user d'une app tierce.
 */
export const userSchema = z.object({
  id: z.uuid(),
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.email(),
  is_admin: z.boolean(),
  is_verified: z.boolean(),
  is_active: z.boolean(),
})

export type User = z.infer<typeof userSchema>

/**
 * Payload d'inscription (`UserCreate`) — POST /v1/users.
 */
export const userCreateSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
})

export type UserCreateValues = z.infer<typeof userCreateSchema>

/**
 * Payload de mise à jour (`UserUpdate`) — PATCH /v1/users/{user_id}. Tous les champs sont optionnels.
 */
export const userUpdateSchema = z.object({
  first_name: z.string().min(1).optional(),
  last_name: z.string().min(1).optional(),
  email: z.email().optional(),
  password: z.string().min(8).optional(),
})

export type UserUpdateValues = z.infer<typeof userUpdateSchema>

/**
 * Sous-ensemble du formulaire "Informations générales" de `/dashboard/settings`
 * (PATCH /v1/users/{user_id} avec uniquement ces champs).
 */
export const userGeneralInfoSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.email(),
})

export type UserGeneralInfoValues = z.infer<typeof userGeneralInfoSchema>

/**
 * Sous-ensemble du formulaire "Mot de passe" de `/dashboard/settings`
 * (PATCH /v1/users/{user_id} avec uniquement `password`) — `confirmPassword` reste local au formulaire.
 */
export const userPasswordUpdateSchema = z
  .object({
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'passwordMismatch',
    path: ['confirmPassword'],
  })

export type UserPasswordUpdateValues = z.infer<typeof userPasswordUpdateSchema>

/**
 * Enveloppe de pagination générique (`Page[UserRead]`) — GET /v1/users.
 */
export const userPageSchema = z.object({
  items: z.array(userSchema),
  total: z.number().int(),
  limit: z.number().int(),
  offset: z.number().int(),
})

export type UserPage = z.infer<typeof userPageSchema>
