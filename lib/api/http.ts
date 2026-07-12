import axios from 'axios'
import type { ApiErrorMessage } from '@/types/auth'

const ACCESS_TOKEN_KEY = 'step_token'

/**
 * Instance axios partagée par tous les clients API (`lib/[dossier]/client.ts`).
 * Base URL configurée via `NEXT_PUBLIC_BACKEND_URL` (`.env`).
 */
export const http = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_BACKEND_URL}/v1`,
  headers: { 'Content-Type': 'application/json' },
})

/**
 * Lit le JWT de session depuis `localStorage`. Renvoie `null` côté serveur ou si absent.
 */
export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

/**
 * Stocke le JWT de session dans `localStorage`.
 */
export function setAccessToken(token: string): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(ACCESS_TOKEN_KEY, token)
}

/**
 * Supprime le JWT de session de `localStorage`.
 */
export function clearAccessToken(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(ACCESS_TOKEN_KEY)
}

http.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

/**
 * Traduit une erreur axios en message bilingue générique pour l'UI.
 * Ne couvre que les cas génériques/indépendants du contexte métier (401 = session expirée,
 * 404 = ressource introuvable, etc). Les clients (`lib/[dossier]/client.ts`) doivent
 * surcharger un statut *avant* d'appeler ceci dès que sa signification dépend de l'endpoint
 * (ex: un 401 sur `/login` veut dire "identifiants invalides", pas "session expirée").
 */
export function toApiError(error: unknown): ApiErrorMessage {
  if (axios.isAxiosError(error)) {
    if (error.message === 'Network Error') {
      return { fr: "Vous n'êtes pas connecté à internet.", en: 'You are not connected to the internet.' }
    }
    const status = error.response?.status
    if (status === 400) return { fr: 'Requête invalide.', en: 'Invalid request.' }
    if (status === 401) return { fr: 'Session expirée.', en: 'Session expired.' }
    if (status === 403) return { fr: 'Action non autorisée.', en: 'Action not authorized.' }
    if (status === 404) return { fr: 'Ressource introuvable.', en: 'Resource not found.' }
    if (status === 409) return { fr: 'Cette ressource existe déjà.', en: 'This resource already exists.' }
    if (status === 422) return { fr: 'Données invalides.', en: 'Invalid data.' }
    if (status === 429) {
      const retryAfter = Number(error.response?.headers?.['retry-after'])
      const seconds = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : null
      return seconds
        ? {
            fr: `Trop de tentatives. Réessayez dans ${seconds} secondes.`,
            en: `Too many attempts. Try again in ${seconds} seconds.`,
          }
        : { fr: 'Trop de tentatives. Réessayez plus tard.', en: 'Too many attempts. Try again later.' }
    }
    if (status === 500) return { fr: 'Erreur interne du serveur.', en: 'Internal server error.' }
    if (status === 503) {
      return {
        fr: 'Service temporairement indisponible, réessayez plus tard.',
        en: 'Service temporarily unavailable, please try again.',
      }
    }
  }
  return { fr: 'Une erreur inattendue est survenue.', en: 'An unexpected error occurred.' }
}
