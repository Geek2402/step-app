import axios from 'axios'
import { http, toApiError } from '@/lib/api/http'
import type { ApiErrorMessage } from '@/types/auth'
import {
  userSchema,
  userPageSchema,
  type User,
  type UserPage,
  type UserCreateValues,
  type UserUpdateValues,
} from '@/types/user'

interface ListUsersParams {
  /** Search by first name, last name, or email. */
  search?: string
  limit?: number
  offset?: number
}

/**
 * CRUD client for `/v1/users*`. Each method validates the response with the matching
 * Zod schema and never throws — errors are returned as a bilingual `{ error }`.
 */
class UserClient {
  /**
   * Registers a new developer. POST /v1/users.
   */
  async register(values: UserCreateValues): Promise<{ data?: User; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post('/users', values)
      return { data: userSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        return { error: { fr: 'Un compte existe déjà avec cet email.', en: 'An account already exists with this email.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Lists users (admin). GET /v1/users.
   */
  async list(params: ListUsersParams = {}): Promise<{ data?: UserPage; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get('/users', { params })
      return { data: userPageSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Retrieves the currently authenticated user. GET /v1/users/me.
   */
  async me(): Promise<{ data?: User; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get('/users/me')
      return { data: userSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Retrieves a user by id (admin). GET /v1/users/{user_id}.
   */
  async get(userId: string): Promise<{ data?: User; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.get(`/users/${userId}`)
      return { data: userSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Updates a user. PATCH /v1/users/{user_id}.
   */
  async update(userId: string, values: UserUpdateValues): Promise<{ data?: User; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.patch(`/users/${userId}`, values)
      return { data: userSchema.parse(data) }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 409) {
        return { error: { fr: 'Un compte existe déjà avec cet email.', en: 'An account already exists with this email.' } }
      }
      return { error: toApiError(error) }
    }
  }

  /**
   * Deletes a user (admin). DELETE /v1/users/{user_id}.
   */
  async delete(userId: string): Promise<{ error?: ApiErrorMessage }> {
    try {
      await http.delete(`/users/${userId}`)
      return {}
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Reactivates a user (admin). POST /v1/users/{user_id}/activate.
   */
  async activate(userId: string): Promise<{ data?: User; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/users/${userId}/activate`)
      return { data: userSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Deactivates a user (admin). POST /v1/users/{user_id}/deactivate.
   */
  async deactivate(userId: string): Promise<{ data?: User; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/users/${userId}/deactivate`)
      return { data: userSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Promotes a user to admin (admin). POST /v1/users/{user_id}/promote-admin.
   */
  async promoteAdmin(userId: string): Promise<{ data?: User; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/users/${userId}/promote-admin`)
      return { data: userSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }

  /**
   * Removes admin rights from a user (admin). POST /v1/users/{user_id}/demote-admin.
   */
  async demoteAdmin(userId: string): Promise<{ data?: User; error?: ApiErrorMessage }> {
    try {
      const { data } = await http.post(`/users/${userId}/demote-admin`)
      return { data: userSchema.parse(data) }
    } catch (error) {
      return { error: toApiError(error) }
    }
  }
}

export const userClient = new UserClient()
