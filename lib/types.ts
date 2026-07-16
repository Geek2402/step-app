/** Supported UI language codes. */
export type Lang = 'fr' | 'en'

/** Shape of a developer app row used by the prototype/mock UI. */
export interface AppData {
  id: string
  name: string
  initial: string
  iconBg: string
  apiKey: string
  owner: string
  users: string
  disabled: boolean
  isTest: boolean
}

/** Shape of an end-user row used by the prototype/mock UI. */
export interface UserData {
  email: string
  app: string
  firstSeen: string
  lastActive_fr: string
  lastActive_en: string
  status: 'active' | 'inactive' | 'blocked'
  blocked: boolean
  joined: string
}

/** Shape of a login history row used by the prototype/mock UI. */
export interface LoginEvent {
  user: string
  app: string
  ip: string
  status: 'success' | 'otp_failed' | 'expired'
  date: string
}
