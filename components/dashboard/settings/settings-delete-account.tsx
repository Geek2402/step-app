'use client'

import { useState } from 'react'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { AccountDeleteDialog } from './account-delete-dialog'

/** Section "Supprimer mon compte" — avertissement d'irréversibilité + bouton avec modale de confirmation. */
export function SettingsDeleteAccount() {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const [open, setOpen] = useState(false)

  return (
    <div>
      <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--step-status-error)', marginBottom: '12px' }}>
        {t.settingsDeleteTitle}
      </div>

      <div
        className="step-card"
        style={{
          maxWidth: '480px',
          borderColor: 'color-mix(in oklch, var(--step-status-error) 35%, var(--step-border-default))',
        }}
      >
        <div style={{ fontSize: '13.5px', color: 'var(--step-text-tertiary)', marginBottom: '20px', lineHeight: '1.6' }}>
          {t.settingsDeleteWarning}
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          style={{
            padding: '12px 20px',
            fontSize: '14px',
            fontWeight: 600,
            borderRadius: 'var(--radius-lg)',
            border: 'none',
            color: 'var(--step-bg-base)',
            background: 'var(--step-status-error)',
            cursor: 'pointer',
          }}
        >
          {t.settingsDeleteCta}
        </button>
      </div>

      <AccountDeleteDialog
        key={String(open)}
        open={open}
        lang={lang}
        title={t.settingsDeleteConfirmTitle}
        body={t.settingsDeleteConfirmBody}
        warning={t.deleteConfirmWarning}
        cancelLabel={t.cancel}
        confirmLabel={t.confirmDelete}
        submittingLabel={t.settingsDeletingAccount}
        successLabel={t.settingsDeleteSuccess}
        onCancel={() => setOpen(false)}
      />
    </div>
  )
}
