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
    users: '/dashboard/users',
    metrics: '/dashboard/metrics',
    docs: '/dashboard/docs',
  },
} as const
