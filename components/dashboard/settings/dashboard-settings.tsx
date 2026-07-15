'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { useUser } from '@/contexts/auth/user-context'
import { SettingsSidebar, type SettingsSection } from './settings-sidebar'
import { SettingsGeneralForm } from './settings-general-form'
import { SettingsPasswordForm } from './settings-password-form'
import { SettingsDeleteAccount } from './settings-delete-account'

/** Page `/dashboard/settings` : deux colonnes (1/3 sections, 2/3 contenu), même principe que `/dashboard/docs`. */
export default function DashboardSettings() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const { user, isLoading } = useUser()
  const accent = user?.is_admin === true ? 'admin' : 'dev'

  const [section, setSection] = useState<SettingsSection>('general')

  if (isLoading) {
    return (
      <div style={{ padding: '48px 0', textAlign: 'center', fontSize: '14px', color: 'var(--step-text-muted)' }}>
        {t.loadingApps}
      </div>
    )
  }

  if (!user) return null

  return (
    <div>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)', marginBottom: '8px' }}>
        {t.settingsPageTitle}
      </div>
      <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', marginBottom: '24px' }}>
        {t.settingsPageSubtitle}
      </div>

      <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 33%', maxWidth: '33%' }}>
          <SettingsSidebar
            section={section}
            onSectionChange={setSection}
            labels={{
              general: t.settingsSectionGeneral,
              password: t.settingsSectionPassword,
              delete: t.settingsSectionDelete,
            }}
            accent={accent}
          />
        </div>

        <div style={{ flex: '1 1 67%', maxWidth: '67%', minWidth: 0 }}>
          {section === 'general' && <SettingsGeneralForm />}
          {section === 'password' && <SettingsPasswordForm />}
          {section === 'delete' && <SettingsDeleteAccount />}
        </div>
      </div>
    </div>
  )
}
