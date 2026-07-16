import axios from 'axios'
import { http, toApiError } from '@/lib/api/http'
import type { ApiErrorMessage } from '@/types/auth'
import {
  appSchema,
  appCreatedSchema,
  appPageSchema,
  type App,
  type AppCreated,
  type AppPage,
  type AppCreateValues,
  type AppUpdateValues,
} from '@/types/app'

/** Builds the `X-App-Token` header expected by `GET /v1/apps/by-token`. */
function appTokenHeaders(appToken: string) {
  return { headers: { 'X-App-Token': appToken } }
}

interface ListAppsParams {
  mine?: boolean
  /** Live search by app name (admin only). */
  search?: string
  limit?: number
  offset?: number
}

/**
 * CRUD client for `/v1/apps*`. Each method validates the response with the matching
 * Zod schema and never throws — errors are returned as a bilingual `{ error }`.
 */
class AppsClient {
  /**
   * Creates a new app and generates its secret token. POST /v1/apps.
   * The returned `token` is visible only once — never store it in plaintext.
   */
  async create(values: AppCreateValues): Promise<{ data?: AppCreated; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post('/apps', values)
      return { data: appCreatedSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Lists apps. GET /v1/apps.
   * An admin sees all apps by default, `mine: true` restricts to their own.
   * A non-admin developer always sees only their own apps.
   */
  async list(params: ListAppsParams = {}): Promise<{ data?: AppPage; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get('/apps', { params })
      return { data: appPageSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Fetches an app by id. GET /v1/apps/{app_id}.
   * Returns 404 both when the app does not exist and when it belongs to another
   * developer (non-admin), so as not to reveal its existence — `notFound: true` lets
   * the caller distinguish this case (e.g. to redirect) from a generic error.
   */
  async get(appId: string): Promise<{ data?: App; error?: ApiErrorMessage; notFound?: true }> {
    try {
      const { data } = await http.get(`/apps/${appId}`)
      return { data: appSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'App introuvable.', en: 'App not found.' }, notFound: true }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Fetches an app from its secret token. GET /v1/apps/by-token.
   * Used by the `/dashboard/users` page to find the app whose end users are to be
   * managed. Returns 401 if the token is missing, invalid, or inactive — `notFound: true`
   * lets the caller distinguish this case from a generic error.
   */
  async getByToken(appToken: string): Promise<{ data?: App; error?: ApiErrorMessage; notFound?: true }> {
    try {
      const { data } = await http.get('/apps/by-token', appTokenHeaders(appToken))
      return { data: appSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return { error: { fr: 'Token invalide ou introuvable.', en: 'Invalid or unknown token.' }, notFound: true }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Updates an app's name and/or frontend URL. PATCH /v1/apps/{app_id}.
   */
  async update(appId: string, values: AppUpdateValues): Promise<{ data?: App; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.patch(`/apps/${appId}`, values)
      return { data: appSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'App introuvable.', en: 'App not found.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Regenerates an app's secret token. POST /v1/apps/{app_id}/rotate-token.
   * The old token is immediately invalidated; the new one is visible only once.
   */
  async rotateToken(appId: string): Promise<{ data?: AppCreated; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/apps/${appId}/rotate-token`)
      return { data: appCreatedSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'App introuvable.', en: 'App not found.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Permanently deletes an app. DELETE /v1/apps/{app_id}.
   */
  async delete(appId: string): Promise<{ error?: ApiErrorMessage }> {
    try {
      await http.delete(`/apps/${appId}`)
      return {}
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'App introuvable.', en: 'App not found.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Reactivates a deactivated app. POST /v1/apps/{app_id}/activate.
   */
  async activate(appId: string): Promise<{ data?: App; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/apps/${appId}/activate`)
      return { data: appSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'App introuvable.', en: 'App not found.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Deactivates an app (its tokens become invalid). POST /v1/apps/{app_id}/deactivate.
   */
  async deactivate(appId: string): Promise<{ data?: App; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/apps/${appId}/deactivate`)
      return { data: appSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { error: { fr: 'App introuvable.', en: 'App not found.' } }
      }
      return { error: toApiError(error) }
    }
  }
}

export const appsClient = new AppsClient()
