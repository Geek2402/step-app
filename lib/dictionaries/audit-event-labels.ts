import type { Lang } from '../types'
import type { AuditEventType } from '@/types/audit-log'

/** Libellé bilingue (fr/en) de chaque `AuditEventType` du catalogue d'audit. */
const AUDIT_EVENT_LABELS: Record<AuditEventType, Record<Lang, string>> = {
  user_registered: { fr: 'Utilisateur inscrit', en: 'User registered' },
  user_login_failed: { fr: 'Échec de connexion (utilisateur)', en: 'User login failed' },
  user_otp_requested: { fr: 'Code OTP demandé (utilisateur)', en: 'User OTP requested' },
  user_otp_verify_failed: { fr: 'Échec de vérification OTP (utilisateur)', en: 'User OTP verification failed' },
  user_login_success: { fr: 'Connexion utilisateur réussie', en: 'User login succeeded' },
  user_logout: { fr: 'Déconnexion utilisateur', en: 'User logged out' },
  user_password_reset_requested: { fr: 'Réinitialisation de mot de passe demandée', en: 'User password reset requested' },
  user_password_reset_failed: { fr: 'Échec de réinitialisation de mot de passe', en: 'User password reset failed' },
  user_password_reset_completed: { fr: 'Mot de passe réinitialisé', en: 'User password reset completed' },
  user_read: { fr: 'Consultation utilisateur', en: 'User viewed' },
  user_list: { fr: 'Liste des utilisateurs consultée', en: 'User list viewed' },
  user_updated: { fr: 'Utilisateur mis à jour', en: 'User updated' },
  user_deleted: { fr: 'Utilisateur supprimé', en: 'User deleted' },
  user_activated: { fr: 'Utilisateur activé', en: 'User activated' },
  user_deactivated: { fr: 'Utilisateur désactivé', en: 'User deactivated' },
  user_promoted_admin: { fr: 'Utilisateur promu admin', en: 'User promoted to admin' },
  user_demoted_admin: { fr: "Droits admin retirés à l'utilisateur", en: 'User admin rights removed' },
  end_user_registered: { fr: 'End-user inscrit', en: 'End-user registered' },
  end_user_login_failed: { fr: 'Échec de connexion (end-user)', en: 'End-user login failed' },
  end_user_otp_requested: { fr: 'Code OTP demandé (end-user)', en: 'End-user OTP requested' },
  end_user_otp_verify_failed: { fr: 'Échec de vérification OTP (end-user)', en: 'End-user OTP verification failed' },
  end_user_login_success: { fr: 'Connexion end-user réussie', en: 'End-user login succeeded' },
  end_user_logout: { fr: 'Déconnexion end-user', en: 'End-user logged out' },
  end_user_password_reset_requested: {
    fr: 'Réinitialisation de mot de passe demandée (end-user)',
    en: 'End-user password reset requested',
  },
  end_user_password_reset_failed: {
    fr: 'Échec de réinitialisation de mot de passe (end-user)',
    en: 'End-user password reset failed',
  },
  end_user_password_reset_completed: {
    fr: 'Mot de passe réinitialisé (end-user)',
    en: 'End-user password reset completed',
  },
  end_user_read: { fr: 'Consultation end-user', en: 'End-user viewed' },
  end_user_list: { fr: 'Liste des end-users consultée', en: 'End-user list viewed' },
  end_user_updated: { fr: 'End-user mis à jour', en: 'End-user updated' },
  end_user_deleted: { fr: 'End-user supprimé', en: 'End-user deleted' },
  end_user_activated: { fr: 'End-user activé', en: 'End-user activated' },
  end_user_deactivated: { fr: 'End-user désactivé', en: 'End-user deactivated' },
  app_created: { fr: 'App créée', en: 'App created' },
  app_read: { fr: 'Consultation app', en: 'App viewed' },
  app_list: { fr: 'Liste des apps consultée', en: 'App list viewed' },
  app_updated: { fr: 'App mise à jour', en: 'App updated' },
  app_deleted: { fr: 'App supprimée', en: 'App deleted' },
  app_activated: { fr: 'App activée', en: 'App activated' },
  app_deactivated: { fr: 'App désactivée', en: 'App deactivated' },
  app_token_rotated: { fr: 'Token régénéré', en: 'Token rotated' },
  app_token_invalid: { fr: 'Token invalide', en: 'Invalid token' },
  rate_limit_triggered: { fr: 'Limite de requêtes atteinte', en: 'Rate limit triggered' },
  access_denied: { fr: 'Accès refusé', en: 'Access denied' },
  audit_log_list: { fr: "Liste des logs d'audit consultée", en: 'Audit log list viewed' },
}

/** Traduit un `AuditEventType` brut ("user_login_success") en libellé lisible et bilingue. */
export function formatEventType(eventType: AuditEventType, lang: Lang): string {
  return AUDIT_EVENT_LABELS[eventType][lang]
}
