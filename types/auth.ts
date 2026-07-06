import { z } from 'zod'
import { userSchema } from './user'

/**
 * Payload de connexion (`LoginRequest`) — POST /v1/users/auth/login.
 * Déclenche l'envoi d'un OTP par email ; ne renvoie pas encore de session.
 */
export const loginRequestSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
})

export type LoginRequestValues = z.infer<typeof loginRequestSchema>

/**
 * Payload de vérification OTP (`VerifyOtpRequest`) — POST /v1/users/auth/verify-otp.
 */
export const verifyOtpRequestSchema = z.object({
  email: z.email(),
  code: z.string().length(6),
})

export type VerifyOtpRequestValues = z.infer<typeof verifyOtpRequestSchema>

/**
 * Réponse de connexion réussie (`UserTokenResponse`) — contient le JWT et l'utilisateur.
 */
export const userTokenResponseSchema = z.object({
  access_token: z.string().min(1),
  token_type: z.string().default('bearer'),
  user: userSchema,
})

export type UserTokenResponse = z.infer<typeof userTokenResponseSchema>

/**
 * Réponse générique à message (`MessageResponse`) — login, logout, forgot/reset password.
 */
export const messageResponseSchema = z.object({
  message: z.string(),
})

export type MessageResponse = z.infer<typeof messageResponseSchema>

/**
 * Payload de demande de réinitialisation de mot de passe (`ForgotPasswordRequest`).
 */
export const forgotPasswordRequestSchema = z.object({
  email: z.email(),
})

export type ForgotPasswordRequestValues = z.infer<typeof forgotPasswordRequestSchema>

/**
 * Payload de réinitialisation de mot de passe (`ResetPasswordRequest`).
 */
export const resetPasswordRequestSchema = z.object({
  email: z.email(),
  token: z.string().min(1),
  new_password: z.string().min(8),
})

export type ResetPasswordRequestValues = z.infer<typeof resetPasswordRequestSchema>

/**
 * Message d'erreur API bilingue renvoyé par les clients `lib/[dossier]/client.ts`.
 */
export interface ApiErrorMessage {
  fr: string
  en: string
}
