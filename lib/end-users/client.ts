import axios from 'axios'
import { http, toApiError } from '@/lib/api/http'
import type { ApiErrorMessage } from '@/types/auth'
import {
  endUserSchema,
  endUserPageSchema,
  type EndUser,
  type EndUserPage,
  type EndUserCreateValues,
  type EndUserUpdateValues,
} from '@/types/end-user'

interface ListEndUsersParams {
  /** Live search by first name, last name, or email. */
  search?: string
  limit?: number
  offset?: number
}

/**
 * Builds the `X-App-Token` headers required by every `/v1/end-users*` route — the backend
 * identifies the relevant app via this token rather than via the URL.
 */
function appTokenHeaders(appToken: string) {
  return { headers: { 'X-App-Token': appToken } }
}

/**
 * CRUD client for `/v1/end-users*` (a developer app's end-users, not the
 * developers themselves — see `lib/user/client.ts`). Every route requires the app's
 * secret token (`X-App-Token`) in addition to, for management routes, the JWT of the owning
 * developer or an admin. Every method validates the response with the matching Zod schema and never
 * throws — errors are returned as a bilingual `{ error }`.
 */
class EndUsersClient {
  /**
   * Registers a new end-user for the app. POST /v1/end-users.
   */
  async register(
    appToken: string,
    values: EndUserCreateValues,
  ): Promise<{ data?: EndUser; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post('/end-users', values, appTokenHeaders(appToken))
      return { data: endUserSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        return {
          error: {
            fr: 'Un utilisateur existe déjà avec cet email pour cette application.',
            en: 'A user already exists with this email for this app.',
          },
        }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Retrieves the currently signed-in end-user (end-user JWT). GET /v1/end-users/me.
   */
  async me(appToken: string): Promise<{ data?: EndUser; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get('/end-users/me', appTokenHeaders(appToken))
      return { data: endUserSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Lists an app's end-users (app owner or admin). GET /v1/end-users.
   */
  async list(
    appToken: string,
    params: ListEndUsersParams = {},
  ): Promise<{ data?: EndUserPage; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get('/end-users', { params, ...appTokenHeaders(appToken) })
      return { data: endUserPageSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Retrieves an end-user by id (the end-user themselves, the app owner, or an admin).
   * GET /v1/end-users/{end_user_id}.
   */
  async get(appToken: string, endUserId: string): Promise<{ data?: EndUser; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get(`/end-users/${endUserId}`, appTokenHeaders(appToken))
      return { data: endUserSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'Utilisateur introuvable.', en: 'User not found.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Updates an end-user. PATCH /v1/end-users/{end_user_id}.
   */
  async update(
    appToken: string,
    endUserId: string,
    values: EndUserUpdateValues,
  ): Promise<{ data?: EndUser; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.patch(`/end-users/${endUserId}`, values, appTokenHeaders(appToken))
      return { data: endUserSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status
        if (status === 409) {
          return {
            error: {
              fr: 'Un utilisateur existe déjà avec cet email pour cette application.',
              en: 'A user already exists with this email for this app.',
            },
          }
        }
        if (status === 404) {
          return { error: { fr: 'Utilisateur introuvable.', en: 'User not found.' } }
        }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Permanently deletes an end-user. DELETE /v1/end-users/{end_user_id}.
   */
  async delete(appToken: string, endUserId: string): Promise<{ error?: ApiErrorMessage }> {
    try {
      await http.delete(`/end-users/${endUserId}`, appTokenHeaders(appToken))
      return {}
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'Utilisateur introuvable.', en: 'User not found.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Re-activates an end-user (app owner or admin). POST /v1/end-users/{end_user_id}/activate.
   */
  async activate(appToken: string, endUserId: string): Promise<{ data?: EndUser; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/end-users/${endUserId}/activate`, undefined, appTokenHeaders(appToken))
      return { data: endUserSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'Utilisateur introuvable.', en: 'User not found.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Deactivates an end-user (app owner or admin). POST /v1/end-users/{end_user_id}/deactivate.
   */
  async deactivate(appToken: string, endUserId: string): Promise<{ data?: EndUser; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/end-users/${endUserId}/deactivate`, undefined, appTokenHeaders(appToken))
      return { data: endUserSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'Utilisateur introuvable.', en: 'User not found.' } }
      }
      return { error: toApiError(error) }
    }
  }
}

export const endUsersClient = new EndUsersClient()
