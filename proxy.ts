import { NextRequest, NextResponse } from 'next/server'
import { paths } from '@/paths'

/**
 * Locks routes server-side based on the presence of the `step_authenticated` cookie
 * (set client-side by `authClient.verifyOtp` — the actual JWT stays in `localStorage`).
 */
export function proxy(req: NextRequest) {
  const isAuthenticated = req.cookies.get('step_authenticated')?.value
  const { pathname } = req.nextUrl

  const isAuthRoute = pathname.startsWith('/auth')
  const isProtectedRoute = pathname.startsWith('/dashboard')

  // Already signed in but visiting an /auth/* page (sign-in, sign-up, etc.) — send the user
  // straight to the dashboard instead of letting them re-authenticate.
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL(paths.dashboard.overview, req.url))
  }

  // Not signed in but visiting a protected /dashboard/* page — bounce to sign-in, preserving
  // the originally requested path (+ query string) in `redirect` so we can return there after
  // a successful login.
  if (isProtectedRoute && !isAuthenticated) {
    const signInUrl = new URL(paths.auth.signIn, req.url)
    signInUrl.searchParams.set('redirect', pathname + req.nextUrl.search)
    return NextResponse.redirect(signInUrl)
  }

  // Neither case applies (e.g. signed-in user on /dashboard, or anonymous user on /auth) —
  // let the request through unchanged.
  return NextResponse.next()
}

/** Restricts this middleware to the `/auth/*` and `/dashboard/*` route segments. */
export const config = {
  matcher: ['/auth/:path*', '/dashboard/:path*'],
}
