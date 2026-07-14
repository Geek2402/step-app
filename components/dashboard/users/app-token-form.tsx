'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/app/providers'
import { DICT } from '@/lib/dictionaries/dictionary'
import { useAppToken } from '@/contexts/app/app-token-context'
import { appTokenLookupSchema, type AppTokenLookupValues } from '@/types/app'
import ButtonSpinner from '@/components/auth/button-spinner'
import { accentButtonClass, type Accent } from '@/lib/ui/accent'

export interface AppTokenFormProps {
  /** Titre du formulaire — par défaut, la copie orientée "utilisateurs" (page `/dashboard/users`). */
  title?: string
  /** Sous-titre du formulaire — par défaut, la copie orientée "utilisateurs". */
  subtitle?: string
  /** Accent du bouton de soumission — `dev` (indigo, défaut) ou `admin` (ambre). */
  accent?: Accent
}

/**
 * Formulaire de saisie du token secret d'une app — résout l'app correspondante via le
 * contexte `AppTokenProvider`. Reste affiché tant qu'aucune app n'a été résolue.
 * Réutilisé par les pages `/dashboard/users` et `/dashboard/activities` avec des copies
 * différentes via `title`/`subtitle`.
 */
export default function AppTokenForm({ title, subtitle, accent = 'dev' }: AppTokenFormProps) {
  const { lang } = useLanguage()
  const t = DICT[lang].dev
  const { isLoading, error, lookup } = useAppToken()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AppTokenLookupValues>({ resolver: zodResolver(appTokenLookupSchema) })

  const onSubmit = async (values: AppTokenLookupValues) => {
    await lookup(values.token)
  }

  return (
    <div style={{ maxWidth: '480px' }}>
      <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--step-text-primary-strong)', marginBottom: '6px' }}>
        {title ?? t.appTokenFormTitle}
      </div>
      <div style={{ fontSize: '14px', color: 'var(--step-text-tertiary)', marginBottom: '28px' }}>
        {subtitle ?? t.appTokenFormSubtitle}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="step-card">
        {error && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginBottom: '20px' }}>
            {error[lang]}
          </div>
        )}

        <label style={{ fontSize: '13px', color: 'var(--step-text-secondary)', display: 'block', marginBottom: '8px' }}>
          {t.appTokenLabel}
        </label>
        <input
          type="text"
          placeholder="sk_live_..."
          className="step-input"
          style={{ width: '100%', fontFamily: 'var(--font-jetbrains-mono)' }}
          {...register('token')}
        />
        {errors.token && (
          <div style={{ fontSize: '13px', color: 'var(--step-status-error)', marginTop: '6px' }}>{t.errors.required}</div>
        )}

        <button
          type="submit"
          className={accentButtonClass(accent)}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '15px',
            border: 'none',
            marginTop: '20px',
            opacity: isLoading ? 0.7 : 1,
            cursor: isLoading ? 'not-allowed' : 'pointer',
          }}
          disabled={isLoading}
        >
          {isLoading ? <ButtonSpinner /> : t.appTokenSubmitCta}
        </button>
      </form>
    </div>
  )
}
