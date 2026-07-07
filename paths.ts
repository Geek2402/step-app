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
    metrics: '/dashboard/metrics',
    users: '/dashboard/users',
    docs: '/dashboard/docs',
  },

  admin: {
    overview: '/admin',
    users: '/admin/users',
    apps: '/admin/apps',
    createApp: '/admin/apps/new',
    metrics: '/admin/metrics',
  },
} as const
