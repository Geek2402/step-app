import { NextRequest, NextResponse } from 'next/server'
import { paths } from '@/paths'

/**
 * Verrouille les routes côté serveur selon la présence du cookie `step_authenticated`
 * (posé côté client par `authClient.verifyOtp` — le JWT réel reste en `localStorage`).
 */
export function proxy(req: NextRequest) {
  const isAuthenticated = req.cookies.get('step_authenticated')?.value
  const { pathname } = req.nextUrl

  const isAuthRoute = pathname.startsWith('/auth')
  const isProtectedRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/admin')

  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL(paths.dashboard.overview, req.url))
  }

  if (isProtectedRoute && !isAuthenticated) {
    const signInUrl = new URL(paths.auth.signIn, req.url)
    signInUrl.searchParams.set('redirect', pathname + req.nextUrl.search)
    return NextResponse.redirect(signInUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/auth/:path*', '/dashboard/:path*', '/admin/:path*'],
}
