import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { Providers } from './providers'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Step — Auth-as-a-Service',
  description: 'Lightweight authentication platform for developers. One-time code login, no passwords.',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/image/logo/icon.svg', type: 'image/svg+xml' },
      { url: '/image/logo/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/image/logo/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/image/logo/favicon-64.png', sizes: '64x64', type: 'image/png' },
    ],
    apple: [{ url: '/image/logo/apple-touch-icon-180.png', sizes: '180x180', type: 'image/png' }],
    other: [{ rel: 'mask-icon', url: '/image/logo/icon.svg', color: '#8477f3' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0b0f',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}