import { z } from 'zod'

/**
 * Shape of a user as returned by the backend (`UserRead`).
 * Represents a developer (platform account), not an end user of a third-party app.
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
 * Registration payload (`UserCreate`) — POST /v1/users.
 */
export const userCreateSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.email(),
  password: z.string().min(8),
})

export type UserCreateValues = z.infer<typeof userCreateSchema>

/**
 * Update payload (`UserUpdate`) — PATCH /v1/users/{user_id}. All fields are optional.
 */
export const userUpdateSchema = z.object({
  first_name: z.string().min(1).optional(),
  last_name: z.string().min(1).optional(),
  email: z.email().optional(),
  password: z.string().min(8).optional(),
})

export type UserUpdateValues = z.infer<typeof userUpdateSchema>

/**
 * Subset of the "General information" form on `/dashboard/settings`
 * (PATCH /v1/users/{user_id} with only these fields).
 */
export const userGeneralInfoSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.email(),
})

export type UserGeneralInfoValues = z.infer<typeof userGeneralInfoSchema>

/**
 * Subset of the "Password" form on `/dashboard/settings`
 * (PATCH /v1/users/{user_id} with only `password`) — `confirmPassword` stays local to the form.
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
 * Generic pagination envelope (`Page[UserRead]`) — GET /v1/users.
 */
export const userPageSchema = z.object({
  items: z.array(userSchema),
  total: z.number().int(),
  limit: z.number().int(),
  offset: z.number().int(),
})

export type UserPage = z.infer<typeof userPageSchema>
