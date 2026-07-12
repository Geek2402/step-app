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
 * Pose le cookie lisible côté serveur par `proxy.ts` pour indiquer qu'une session existe.
 * Le JWT lui-même reste uniquement en `localStorage`.
 */
export function setAuthCookie(): void {
  if (typeof document === 'undefined') return
  document.cookie = `${AUTH_COOKIE}=true; path=/; SameSite=Lax`
}

/**
 * Supprime le cookie de session posé par `setAuthCookie`.
 */
export function clearAuthCookie(): void {
  if (typeof document === 'undefined') return
  document.cookie = `${AUTH_COOKIE}=; path=/; SameSite=Lax; max-age=0`
}

/**
 * Client d'authentification pour `/v1/users/auth/*`. Ne lève jamais — les erreurs
 * sont renvoyées en `{ error }` bilingue.
 */
class AuthClient {
  /**
   * Étape 1 : email + mot de passe. Déclenche l'envoi d'un OTP par email. POST /v1/users/auth/login.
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
   * Étape 2 : vérifie le code OTP et ouvre la session. POST /v1/users/auth/verify-otp.
   * Stocke le JWT en `localStorage` et pose le cookie `step_authenticated`.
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
   * Déconnecte l'utilisateur. POST /v1/users/auth/logout.
   * Nettoie le JWT local et le cookie de session, même en cas d'erreur réseau.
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
   * Envoie un email de réinitialisation de mot de passe. POST /v1/users/auth/forgot-password.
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
   * Applique le nouveau mot de passe à partir du token reçu par email. POST /v1/users/auth/reset-password.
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
