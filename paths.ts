/**
 * Centralized, typed registry of every route in the app. Every `<Link>` href,
 * `router.push(...)`, and redirect target must reference this object rather than a
 * hardcoded route string.
 */
export const paths = {
  root: '/',
  pricing: '/pricing',
  serviceUnavailable: '/service-unavailable',

  auth: {
    signIn: '/auth/sign-in',
    signUp: '/auth/sign-up',
    verifyOtp: '/auth/verify-otp',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
  },

  dashboard: {
    overview: '/dashboard',
    apps: '/dashboard/apps',
    createApp: '/dashboard/apps/new',
    appDetails: (id: string) => `/dashboard/apps/${id}`,
    appUpdate: (id: string) => `/dashboard/apps/${id}/update`,
    users: '/dashboard/users',
    activities: '/dashboard/activities',
    docs: '/dashboard/docs',
    settings: '/dashboard/settings',
  },
} as const
