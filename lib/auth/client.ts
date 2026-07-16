import axios from 'axios'
import { http, toApiError, setAccessToken, clearAccessToken } from '@/lib/api/http'
import type { ApiErrorMessage } from '@/types/auth'
import {
  messageResponseSchema,
  userTokenResponseSchema,
  type LoginRequestValues,
  type VerifyOtpRequestValues,
  type ForgotPasswordRequestValues,
  type ResetPasswordRequestValues,
  type UserTokenResponse,
} from '@/types/auth'

const AUTH_COOKIE = 'step_authenticated'

/**
 * Sets the cookie readable server-side by `proxy.ts` to indicate a session exists.
 * The JWT itself stays only in `localStorage`.
 */
export function setAuthCookie(): void {
  if (typeof document === 'undefined') return
  document.cookie = `${AUTH_COOKIE}=true; path=/; SameSite=Lax`
}

/**
 * Removes the session cookie set by `setAuthCookie`.
 */
export function clearAuthCookie(): void {
  if (typeof document === 'undefined') return
  document.cookie = `${AUTH_COOKIE}=; path=/; SameSite=Lax; max-age=0`
}

/**
 * Authentication client for `/v1/users/auth/*`. Never throws — errors
 * are returned as a bilingual `{ error }`.
 */
class AuthClient {
  /**
   * Step 1: email + password. Triggers sending an OTP by email. POST /v1/users/auth/login.
   */
  async login(values: LoginRequestValues): Promise<{ message?: string; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post('/users/auth/login', values)
      return { message: messageResponseSchema.parse(data).message }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status
        if (status === 401) {
          return { error: { fr: 'Email ou mot de passe incorrect.', en: 'Incorrect email or password.' } }
        }
        if (status === 403) {
          return { error: { fr: 'Ce compte est désactivé.', en: 'This account is disabled.' } }
        }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Step 2: verifies the OTP code and opens the session. POST /v1/users/auth/verify-otp.
   * Stores the JWT in `localStorage` and sets the `step_authenticated` cookie.
   */
  async verifyOtp(values: VerifyOtpRequestValues): Promise<{ data?: UserTokenResponse; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post('/users/auth/verify-otp', values)
      const parsed = userTokenResponseSchema.parse(data)
      setAccessToken(parsed.access_token)
      setAuthCookie()
      return { data: parsed }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return { error: { fr: 'Code invalide ou expiré.', en: 'Invalid or expired code.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Logs the user out. POST /v1/users/auth/logout.
   * Clears the local JWT and the session cookie, even on a network error.
   */
  async logout(): Promise<{ error?: ApiErrorMessage }> {
    try {
      await http.post('/users/auth/logout')
      return {}
    } catch (error) {
      return { error: toApiError(error) }
    } finally {
      clearAccessToken()
      clearAuthCookie()
    }
  }

  /**
   * Sends a password reset email. POST /v1/users/auth/forgot-password.
   */
  async forgotPassword(values: ForgotPasswordRequestValues): Promise<{ message?: string; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post('/users/auth/forgot-password', values)
      return { message: messageResponseSchema.parse(data).message }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Applies the new password using the token received by email. POST /v1/users/auth/reset-password.
   */
  async resetPassword(values: ResetPasswordRequestValues): Promise<{ message?: string; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post('/users/auth/reset-password', values)
      return { message: messageResponseSchema.parse(data).message }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 400) {
        return {
          error: { fr: 'Lien de réinitialisation invalide ou expiré.', en: 'Invalid or expired reset link.' },
        }
      }
      return { error: toApiError(error) }
    }
  }
}

export const authClient = new AuthClient()
