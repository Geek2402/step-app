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
  /** Recherche live par prénom, nom ou email. */
  search?: string
  limit?: number
  offset?: number
}

/**
 * Construit les headers `X-App-Token` requis par chaque route `/v1/end-users*` — le backend
 * identifie l'app concernée via ce token plutôt que via l'URL.
 */
function appTokenHeaders(appToken: string) {
  return { headers: { 'X-App-Token': appToken } }
}

/**
 * Client CRUD pour `/v1/end-users*` (les utilisateurs finaux d'une app développeur, pas les
 * développeurs eux-mêmes — voir `lib/user/client.ts`). Chaque route exige le token secret de
 * l'app (`X-App-Token`) en plus, pour les routes de gestion, du JWT du développeur propriétaire
 * ou d'un admin. Chaque méthode valide la réponse avec le schéma Zod correspondant et ne lève
 * jamais — les erreurs sont renvoyées en `{ error }` bilingue.
 */
class EndUsersClient {
  /**
   * Inscrit un nouvel end-user pour l'app. POST /v1/end-users.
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
   * Récupère l'end-user actuellement connecté (JWT end-user). GET /v1/end-users/me.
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
   * Liste les end-users d'une app (propriétaire de l'app ou admin). GET /v1/end-users.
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
   * Récupère un end-user par id (l'end-user lui-même, le propriétaire de l'app, ou un admin).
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
   * Met à jour un end-user. PATCH /v1/end-users/{end_user_id}.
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
   * Supprime définitivement un end-user. DELETE /v1/end-users/{end_user_id}.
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
   * Réactive un end-user (propriétaire de l'app ou admin). POST /v1/end-users/{end_user_id}/activate.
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
   * Désactive un end-user (propriétaire de l'app ou admin). POST /v1/end-users/{end_user_id}/deactivate.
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
