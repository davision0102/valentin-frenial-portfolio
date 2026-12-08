import { site } from '@/config/site'

/**
 * Consentement à la mesure d'audience (Contentsquare). Rien n'est chargé tant
 * que le visiteur n'a pas accepté ; son choix est gardé dans le navigateur.
 */
export type ConsentChoice = 'accepte' | 'refuse'

const STORAGE_KEY = 'consentement-audience'
/** Événement envoyé quand le visiteur veut revoir son choix. */
export const CONSENT_RESET_EVENT = 'consentement-a-revoir'

export function readConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'accepte' || value === 'refuse' ? value : null
  } catch {
    return null // stockage bloqué : on redemandera à chaque visite
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(STORAGE_KEY, choice)
  } catch {
    // stockage bloqué : le choix vaut pour cette page seulement
  }
  if (choice === 'accepte') loadContentsquare()
}

/** Charge le script Contentsquare une seule fois. */
export function loadContentsquare() {
  if (document.querySelector(`script[src="${site.contentsquareUrl}"]`)) return
  const script = document.createElement('script')
  script.src = site.contentsquareUrl
  script.defer = true
  document.head.appendChild(script)
}

/**
 * « Gérer les cookies » : efface le choix et rouvre la bannière. Si la mesure
 * tournait déjà, on recharge la page pour l'arrêter vraiment.
 */
export function resetConsent() {
  const wasAccepted = readConsent() === 'accepte'
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // rien à effacer
  }
  if (wasAccepted) window.location.reload()
  else window.dispatchEvent(new Event(CONSENT_RESET_EVENT))
}
