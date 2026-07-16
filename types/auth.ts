import { z } from 'zod'
import { userSchema } from './user'

/**
 * Login payload (`LoginRequest`) — POST /v1/users/auth/login.
 * Triggers sending an OTP by email; does not yet return a session.
 */
export const loginRequestSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
})

export type LoginRequestValues = z.infer<typeof loginRequestSchema>

/**
 * OTP verification payload (`VerifyOtpRequest`) — POST /v1/users/auth/verify-otp.
 */
export const verifyOtpRequestSchema = z.object({
  email: z.email(),
  code: z.string().length(6),
})

export type VerifyOtpRequestValues = z.infer<typeof verifyOtpRequestSchema>

/**
 * Successful login response (`UserTokenResponse`) — contains the JWT and the user.
 */
export const userTokenResponseSchema = z.object({
  access_token: z.string().min(1),
  token_type: z.string().default('bearer'),
  user: userSchema,
})

export type UserTokenResponse = z.infer<typeof userTokenResponseSchema>

/**
 * Generic message response (`MessageResponse`) — login, logout, forgot/reset password.
 */
export const messageResponseSchema = z.object({
  message: z.string(),
})

export type MessageResponse = z.infer<typeof messageResponseSchema>

/**
 * Password reset request payload (`ForgotPasswordRequest`).
 */
export const forgotPasswordRequestSchema = z.object({
  email: z.email(),
})

export type ForgotPasswordRequestValues = z.infer<typeof forgotPasswordRequestSchema>

/**
 * Password reset payload (`ResetPasswordRequest`).
 */
export const resetPasswordRequestSchema = z.object({
  email: z.email(),
  token: z.string().min(1),
  new_password: z.string().min(8),
})

export type ResetPasswordRequestValues = z.infer<typeof resetPasswordRequestSchema>

/**
 * Bilingual API error message returned by the `lib/[folder]/client.ts` clients.
 */
export interface ApiErrorMessage {
  fr: string
  en: string
}
