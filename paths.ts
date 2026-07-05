export const paths = {
  root: '/',
  pricing: '/pricing',

  auth: {
    login: '/login',
    signup: '/signup',
    otp: '/otp',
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
