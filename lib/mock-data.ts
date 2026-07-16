import type { AppData, UserData, LoginEvent } from './types'

/** Mock developer apps used to prototype the dashboard UI before wiring the real API. */
export const DEV_APPS: AppData[] = [
  { id: '1', name: 'Acme Web', initial: 'A', iconBg: 'oklch(35% 0.1 275)', apiKey: 'pk_live_4f2a...9c1', owner: 'ada@acme.com', users: '2,481', disabled: false, isTest: false },
  { id: '2', name: 'Acme Mobile', initial: 'M', iconBg: 'oklch(35% 0.1 200)', apiKey: 'pk_live_9b7e...3d4', owner: 'ada@acme.com', users: '1,092', disabled: false, isTest: false },
  { id: '3', name: 'Acme Admin Portal', initial: 'P', iconBg: 'oklch(35% 0.1 320)', apiKey: 'pk_live_1c88...7f2', owner: 'ada@acme.com', users: '64', disabled: false, isTest: false },
  { id: '4', name: 'Sandbox', initial: 'S', iconBg: 'oklch(30% 0.02 264)', apiKey: 'pk_test_aa11...002', owner: 'gus@acme.com', users: '12', disabled: false, isTest: true },
]

/** Mock end-users used to prototype the dashboard UI before wiring the real API. */
export const DEV_USERS: UserData[] = [
  { email: 'ada@acme.com', app: 'Acme Web', firstSeen: '12 jan 2026', lastActive_fr: 'Il y a 2h', lastActive_en: '2h ago', status: 'active', blocked: false, joined: '12 jan 2026' },
  { email: 'ben@acme.com', app: 'Acme Mobile', firstSeen: '03 fév 2026', lastActive_fr: 'Il y a 4h', lastActive_en: '4h ago', status: 'active', blocked: false, joined: '03 fév 2026' },
  { email: 'carla@acme.com', app: 'Acme Web', firstSeen: '19 fév 2026', lastActive_fr: 'Il y a 1j', lastActive_en: '1d ago', status: 'active', blocked: false, joined: '19 fév 2026' },
  { email: 'dan@acme.com', app: 'Acme Admin Portal', firstSeen: '02 mar 2026', lastActive_fr: 'Il y a 3j', lastActive_en: '3d ago', status: 'inactive', blocked: false, joined: '02 mar 2026' },
  { email: 'elo@acme.com', app: 'Acme Web', firstSeen: '14 mar 2026', lastActive_fr: 'Il y a 5h', lastActive_en: '5h ago', status: 'active', blocked: false, joined: '14 mar 2026' },
  { email: 'faye@acme.com', app: 'Acme Mobile', firstSeen: '30 avr 2026', lastActive_fr: 'Il y a 30min', lastActive_en: '30min ago', status: 'active', blocked: false, joined: '30 avr 2026' },
  { email: 'gus@acme.com', app: 'Sandbox', firstSeen: '10 mai 2026', lastActive_fr: 'Il y a 12j', lastActive_en: '12d ago', status: 'blocked', blocked: true, joined: '10 mai 2026' },
]

/** Mock login history used to prototype the dashboard UI before wiring the real API. */
export const LOGIN_HISTORY: LoginEvent[] = [
  { user: 'ada@acme.com', app: 'Acme Web', ip: '82.14.22.90', status: 'success', date: '02 juil, 14:02' },
  { user: 'ben@acme.com', app: 'Acme Mobile', ip: '91.203.4.11', status: 'success', date: '02 juil, 13:41' },
  { user: 'carla@acme.com', app: 'Acme Web', ip: '77.88.10.5', status: 'otp_failed', date: '02 juil, 12:58' },
  { user: 'dan@acme.com', app: 'Acme Admin Portal', ip: '45.9.128.3', status: 'success', date: '02 juil, 11:20' },
  { user: 'elo@acme.com', app: 'Acme Web', ip: '203.0.113.9', status: 'success', date: '02 juil, 09:47' },
  { user: 'faye@acme.com', app: 'Acme Mobile', ip: '198.51.100.2', status: 'expired', date: '01 juil, 22:15' },
]

/** Mock weekly login counts for the dev dashboard chart. */
export const CHART_DATA_DEV = [40, 62, 51, 78, 66, 90, 74]
/** Mock weekly login counts for the admin dashboard chart. */
export const CHART_DATA_ADMIN = [55, 68, 60, 82, 74, 91, 85]

/**
 * Maps a login event status to its semantic status color.
 * @param status - Outcome of the login event.
 * @returns The matching `oklch(...)` color string.
 */
export function getStatusColor(status: 'success' | 'otp_failed' | 'expired'): string {
  if (status === 'success') return 'oklch(70% 0.15 145)'
  if (status === 'expired') return 'oklch(65% 0.15 60)'
  return 'oklch(65% 0.15 30)'
}

/**
 * Maps an end-user status to its semantic status color.
 * @param status - Current state of the end-user.
 * @returns The matching `oklch(...)` color string.
 */
export function getUserStatusColor(status: 'active' | 'inactive' | 'blocked'): string {
  if (status === 'active') return 'oklch(70% 0.15 145)'
  if (status === 'blocked') return 'oklch(65% 0.15 30)'
  return 'oklch(55% 0.02 264)'
}

/**
 * Maps an app's disabled/test flags to its semantic status color.
 * @param disabled - Whether the app is deactivated.
 * @param isTest - Whether the app is a sandbox/test app.
 * @returns The matching `oklch(...)` color string.
 */
export function getAppStatusColor(disabled: boolean, isTest: boolean): string {
  if (disabled) return 'oklch(65% 0.15 30)'
  if (isTest) return 'oklch(70% 0.15 90)'
  return 'oklch(70% 0.15 145)'
}

/**
 * Generates a random lowercase hexadecimal string, used to fake API keys/ids in mock data.
 * @param n - Number of hex characters to generate.
 * @returns A random hex string of length `n`.
 */
export function randHex(n: number): string {
  const chars = 'abcdef0123456789'
  let s = ''
  for (let i = 0; i < n; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return s
}
