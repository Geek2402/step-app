import { UserProvider } from '@/contexts/auth/user-context'

/** Layout racine des routes `/auth/*` — expose l'utilisateur courant via `UserProvider`. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>
}
