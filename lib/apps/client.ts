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

/** Construit le header `X-App-Token` attendu par `GET /v1/apps/by-token`. */
function appTokenHeaders(appToken: string) {
  return { headers: { 'X-App-Token': appToken } }
}

interface ListAppsParams {
  mine?: boolean
  /** Recherche live par nom d'app (admin uniquement). */
  search?: string
  limit?: number
  offset?: number
}

/**
 * Client CRUD pour `/v1/apps*`. Chaque méthode valide la réponse avec le schéma Zod
 * correspondant et ne lève jamais — les erreurs sont renvoyées en `{ error }` bilingue.
 */
class AppsClient {
  /**
   * Crée une nouvelle app et génère son token secret. POST /v1/apps.
   * Le `token` retourné n'est visible qu'une seule fois — ne jamais le stocker en clair.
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
   * Liste les apps. GET /v1/apps.
   * Un admin voit toutes les apps par défaut, `mine: true` restreint aux siennes.
   * Un développeur non-admin ne voit toujours que ses propres apps.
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
   * Récupère une app par id. GET /v1/apps/{app_id}.
   * Renvoie 404 aussi bien si l'app n'existe pas que si elle appartient à un autre
   * développeur (non-admin), pour ne pas révéler son existence — `notFound: true` permet
   * à l'appelant de distinguer ce cas (ex: pour rediriger) d'une erreur générique.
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
   * Récupère une app à partir de son token secret. GET /v1/apps/by-token.
   * Utilisé par la page `/dashboard/users` pour retrouver l'app dont on veut gérer les
   * end-users. Renvoie 401 si le token est manquant, invalide ou inactif — `notFound: true`
   * permet à l'appelant de distinguer ce cas d'une erreur générique.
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
   * Met à jour le nom et/ou l'URL frontend d'une app. PATCH /v1/apps/{app_id}.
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
   * Régénère le token secret d'une app. POST /v1/apps/{app_id}/rotate-token.
   * L'ancien token est immédiatement invalidé ; le nouveau n'est visible qu'une seule fois.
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
   * Supprime définitivement une app. DELETE /v1/apps/{app_id}.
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
   * Réactive une app désactivée. POST /v1/apps/{app_id}/activate.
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
   * Désactive une app (ses tokens deviennent invalides). POST /v1/apps/{app_id}/deactivate.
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
