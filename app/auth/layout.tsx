import { UserProvider } from '@/contexts/auth/user-context'

/** Root layout for the `/auth/*` routes — exposes the current user via `UserProvider`. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>
}
