export type Lang = 'fr' | 'en'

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

export interface LoginEvent {
  user: string
  app: string
  ip: string
  status: 'success' | 'otp_failed' | 'expired'
  date: string
}
