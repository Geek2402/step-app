/**
 * Catalog of `/v1/end-users*` endpoints (management + auth) documented in the
 * "Documentation" tab of `/dashboard/docs`. Single source of truth: the raw
 * Node/Python/HTTP code samples are generated from this metadata (see `endpoint-code-samples.tsx`),
 * not hand-written for each endpoint.
 */

/** HTTP methods used by the documented endpoints. */
export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE'

/** A piece of text provided in both French and English. */
export interface Bilingual {
  fr: string
  en: string
}

export interface EndpointParam {
  name: string
  type: string
  required: boolean
  description: Bilingual
  /** Example value — `string | number | boolean`, never `null`/`undefined` (optional params omitted from samples). */
  example: string | number | boolean
}

export interface EndpointDoc {
  id: string
  method: HttpMethod
  /** Path relative to the API root, e.g. `/v1/end-users/{end_user_id}`. */
  path: string
  category: 'users' | 'auth'
  title: Bilingual
  description: Bilingual
  /** Requires the `X-App-Token` header (the app's secret token). */
  appTokenHeader: boolean
  /** Requires the `Authorization: Bearer <token>` header — the end-user's own session token. */
  authHeader: boolean
  pathParams: EndpointParam[]
  queryParams: EndpointParam[]
  bodyParams: EndpointParam[]
  /** Method name in the simulated SDK, e.g. `endUsers.register` (Node) / `end_users.register` (Python). */
  sdkMethod: { node: string; python: string }
  responseStatus: number
  /** Example response body — `null` for responses with no content (204). */
  responseExample: unknown
}

/** Example end-user object reused across responses that return an end-user's profile. */
const endUserReadExample = {
  id: 'e6a1c2d4-1234-4a5b-9c3d-abcdef123456',
  app_id: 'a1b2c3d4-5678-4e9f-8a1b-1234567890ab',
  first_name: 'Jean',
  last_name: 'Dupont',
  email: 'jean.dupont@example.com',
  is_verified: true,
  is_active: true,
  first_login: '2026-06-01T09:12:00Z',
  last_active: '2026-07-10T17:45:00Z',
}

/** Full catalog of documented `/v1/end-users*` endpoints, grouped by `users` and `auth` categories. */
export const ENDPOINTS: EndpointDoc[] = [
  {
    id: 'register',
    method: 'POST',
    path: '/v1/end-users',
    category: 'users',
    title: { fr: "Inscrire un end-user", en: 'Register an end-user' },
    description: {
      fr: "Crée un nouvel utilisateur final pour votre app.",
      en: 'Creates a new end-user for your app.',
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [],
    queryParams: [],
    bodyParams: [
      { name: 'first_name', type: 'string', required: true, example: 'Jean', description: { fr: 'Prénom', en: 'First name' } },
      { name: 'last_name', type: 'string', required: true, example: 'Dupont', description: { fr: 'Nom', en: 'Last name' } },
      {
        name: 'email',
        type: 'string',
        required: true,
        example: 'jean.dupont@example.com',
        description: { fr: 'Email (unique par app)', en: 'Email (unique per app)' },
      },
      { name: 'password', type: 'string', required: true, example: 'CorrectHorseBatteryStaple', description: { fr: 'Mot de passe', en: 'Password' } },
    ],
    sdkMethod: { node: 'endUsers.register', python: 'end_users.register' },
    responseStatus: 201,
    responseExample: { ...endUserReadExample, is_verified: false, first_login: null, last_active: null },
  },
  {
    id: 'list',
    method: 'GET',
    path: '/v1/end-users',
    category: 'users',
    title: { fr: 'Lister les end-users', en: 'List end-users' },
    description: {
      fr: "Retourne la liste paginée des utilisateurs finaux de votre app, avec recherche optionnelle par prénom, nom ou email.",
      en: "Returns the paginated list of your app's end-users, with optional search by first name, last name or email.",
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [],
    queryParams: [
      { name: 'search', type: 'string', required: false, example: 'jean', description: { fr: 'Recherche live', en: 'Live search' } },
      { name: 'limit', type: 'integer', required: false, example: 20, description: { fr: 'Résultats par page (max 100)', en: 'Results per page (max 100)' } },
      { name: 'offset', type: 'integer', required: false, example: 0, description: { fr: 'Décalage de pagination', en: 'Pagination offset' } },
    ],
    bodyParams: [],
    sdkMethod: { node: 'endUsers.list', python: 'end_users.list' },
    responseStatus: 200,
    responseExample: { items: [endUserReadExample], total: 1, limit: 20, offset: 0 },
  },
  {
    id: 'me',
    method: 'GET',
    path: '/v1/end-users/me',
    category: 'users',
    title: { fr: "Récupérer l'end-user connecté", en: 'Get the current end-user' },
    description: {
      fr: "Retourne le profil de l'end-user authentifié, à partir de son propre token de session.",
      en: "Returns the authenticated end-user's profile, from their own session token.",
    },
    appTokenHeader: true,
    authHeader: true,
    pathParams: [],
    queryParams: [],
    bodyParams: [],
    sdkMethod: { node: 'endUsers.me', python: 'end_users.me' },
    responseStatus: 200,
    responseExample: endUserReadExample,
  },
  {
    id: 'get',
    method: 'GET',
    path: '/v1/end-users/{end_user_id}',
    category: 'users',
    title: { fr: 'Récupérer un end-user par id', en: 'Get an end-user by id' },
    description: {
      fr: "Retourne le profil d'un utilisateur final de votre app.",
      en: "Returns one of your app's end-users.",
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [
      { name: 'end_user_id', type: 'uuid', required: true, example: endUserReadExample.id, description: { fr: "Id de l'end-user", en: 'End-user id' } },
    ],
    queryParams: [],
    bodyParams: [],
    sdkMethod: { node: 'endUsers.get', python: 'end_users.get' },
    responseStatus: 200,
    responseExample: endUserReadExample,
  },
  {
    id: 'update',
    method: 'PATCH',
    path: '/v1/end-users/{end_user_id}',
    category: 'users',
    title: { fr: 'Mettre à jour un end-user', en: 'Update an end-user' },
    description: {
      fr: 'Met à jour un ou plusieurs champs — tous les champs sont optionnels.',
      en: 'Updates one or more fields — every field is optional.',
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [
      { name: 'end_user_id', type: 'uuid', required: true, example: endUserReadExample.id, description: { fr: "Id de l'end-user", en: 'End-user id' } },
    ],
    queryParams: [],
    bodyParams: [
      { name: 'first_name', type: 'string', required: false, example: 'Jean', description: { fr: 'Prénom', en: 'First name' } },
      { name: 'last_name', type: 'string', required: false, example: 'Dupont', description: { fr: 'Nom', en: 'Last name' } },
      { name: 'email', type: 'string', required: false, example: 'jean.dupont@example.com', description: { fr: 'Email', en: 'Email' } },
      { name: 'password', type: 'string', required: false, example: 'NewCorrectHorseStaple', description: { fr: 'Nouveau mot de passe', en: 'New password' } },
    ],
    sdkMethod: { node: 'endUsers.update', python: 'end_users.update' },
    responseStatus: 200,
    responseExample: endUserReadExample,
  },
  {
    id: 'delete',
    method: 'DELETE',
    path: '/v1/end-users/{end_user_id}',
    category: 'users',
    title: { fr: 'Supprimer un end-user', en: 'Delete an end-user' },
    description: {
      fr: 'Supprime définitivement un utilisateur final — action irréversible.',
      en: 'Permanently deletes an end-user — irreversible.',
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [
      { name: 'end_user_id', type: 'uuid', required: true, example: endUserReadExample.id, description: { fr: "Id de l'end-user", en: 'End-user id' } },
    ],
    queryParams: [],
    bodyParams: [],
    sdkMethod: { node: 'endUsers.delete', python: 'end_users.delete' },
    responseStatus: 204,
    responseExample: null,
  },
  {
    id: 'activate',
    method: 'POST',
    path: '/v1/end-users/{end_user_id}/activate',
    category: 'users',
    title: { fr: 'Réactiver un end-user', en: 'Activate an end-user' },
    description: {
      fr: 'Réactive un end-user précédemment désactivé.',
      en: 'Re-activates a previously deactivated end-user.',
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [
      { name: 'end_user_id', type: 'uuid', required: true, example: endUserReadExample.id, description: { fr: "Id de l'end-user", en: 'End-user id' } },
    ],
    queryParams: [],
    bodyParams: [],
    sdkMethod: { node: 'endUsers.activate', python: 'end_users.activate' },
    responseStatus: 200,
    responseExample: endUserReadExample,
  },
  {
    id: 'deactivate',
    method: 'POST',
    path: '/v1/end-users/{end_user_id}/deactivate',
    category: 'users',
    title: { fr: 'Désactiver un end-user', en: 'Deactivate an end-user' },
    description: {
      fr: 'Désactive un end-user — il ne pourra plus se connecter tant que non réactivé.',
      en: "Deactivates an end-user — they won't be able to log in until reactivated.",
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [
      { name: 'end_user_id', type: 'uuid', required: true, example: endUserReadExample.id, description: { fr: "Id de l'end-user", en: 'End-user id' } },
    ],
    queryParams: [],
    bodyParams: [],
    sdkMethod: { node: 'endUsers.deactivate', python: 'end_users.deactivate' },
    responseStatus: 200,
    responseExample: { ...endUserReadExample, is_active: false },
  },
  {
    id: 'login',
    method: 'POST',
    path: '/v1/end-users/auth/login',
    category: 'auth',
    title: { fr: "Connexion (envoi de l'OTP)", en: 'Log in (sends the OTP)' },
    description: {
      fr: "Vérifie l'email et le mot de passe, puis envoie un code à usage unique par email.",
      en: 'Verifies the email and password, then emails a one-time code.',
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [],
    queryParams: [],
    bodyParams: [
      { name: 'email', type: 'string', required: true, example: 'jean.dupont@example.com', description: { fr: 'Email', en: 'Email' } },
      { name: 'password', type: 'string', required: true, example: 'CorrectHorseBatteryStaple', description: { fr: 'Mot de passe', en: 'Password' } },
    ],
    sdkMethod: { node: 'endUsers.auth.login', python: 'end_users.auth.login' },
    responseStatus: 200,
    responseExample: { message: 'A one-time code has been sent to jean.dupont@example.com.' },
  },
  {
    id: 'verify-otp',
    method: 'POST',
    path: '/v1/end-users/auth/verify-otp',
    category: 'auth',
    title: { fr: 'Vérifier le code OTP', en: 'Verify the OTP code' },
    description: {
      fr: "Valide le code reçu par email et ouvre la session — renvoie le token d'accès de l'end-user.",
      en: "Validates the code received by email and opens the session — returns the end-user's access token.",
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [],
    queryParams: [],
    bodyParams: [
      { name: 'email', type: 'string', required: true, example: 'jean.dupont@example.com', description: { fr: 'Email', en: 'Email' } },
      { name: 'code', type: 'string', required: true, example: '123456', description: { fr: 'Code à 6 chiffres', en: '6-digit code' } },
    ],
    sdkMethod: { node: 'endUsers.auth.verifyOtp', python: 'end_users.auth.verify_otp' },
    responseStatus: 200,
    responseExample: {
      access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      token_type: 'bearer',
      email: 'jean.dupont@example.com',
      end_user: endUserReadExample,
    },
  },
  {
    id: 'logout',
    method: 'POST',
    path: '/v1/end-users/auth/logout',
    category: 'auth',
    title: { fr: 'Déconnexion', en: 'Log out' },
    description: {
      fr: "Invalide la session en cours de l'end-user.",
      en: "Invalidates the end-user's current session.",
    },
    appTokenHeader: true,
    authHeader: true,
    pathParams: [],
    queryParams: [],
    bodyParams: [],
    sdkMethod: { node: 'endUsers.auth.logout', python: 'end_users.auth.logout' },
    responseStatus: 200,
    responseExample: { message: 'Logged out.' },
  },
  {
    id: 'forgot-password',
    method: 'POST',
    path: '/v1/end-users/auth/forgot-password',
    category: 'auth',
    title: { fr: 'Mot de passe oublié', en: 'Forgot password' },
    description: {
      fr: 'Envoie un email de réinitialisation de mot de passe.',
      en: 'Sends a password-reset email.',
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [],
    queryParams: [],
    bodyParams: [{ name: 'email', type: 'string', required: true, example: 'jean.dupont@example.com', description: { fr: 'Email', en: 'Email' } }],
    sdkMethod: { node: 'endUsers.auth.forgotPassword', python: 'end_users.auth.forgot_password' },
    responseStatus: 200,
    responseExample: { message: 'If an account exists, a reset link has been sent.' },
  },
  {
    id: 'reset-password',
    method: 'POST',
    path: '/v1/end-users/auth/reset-password',
    category: 'auth',
    title: { fr: 'Réinitialiser le mot de passe', en: 'Reset password' },
    description: {
      fr: 'Applique un nouveau mot de passe à partir du token reçu par email.',
      en: 'Applies a new password using the token received by email.',
    },
    appTokenHeader: true,
    authHeader: false,
    pathParams: [],
    queryParams: [],
    bodyParams: [
      { name: 'email', type: 'string', required: true, example: 'jean.dupont@example.com', description: { fr: 'Email', en: 'Email' } },
      { name: 'token', type: 'string', required: true, example: 'a1b2c3d4-reset-token', description: { fr: 'Token reçu par email', en: 'Token received by email' } },
      { name: 'new_password', type: 'string', required: true, example: 'NewCorrectHorseStaple', description: { fr: 'Nouveau mot de passe', en: 'New password' } },
    ],
    sdkMethod: { node: 'endUsers.auth.resetPassword', python: 'end_users.auth.reset_password' },
    responseStatus: 200,
    responseExample: { message: 'Password reset.' },
  },
]
