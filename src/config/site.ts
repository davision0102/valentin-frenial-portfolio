/**
 * Identité du site. C'est le seul endroit à modifier pour changer le nom,
 * l'e-mail ou les liens : ils sont lus d'ici partout dans l'app.
 * Les textes sont dans src/i18n/fr.ts.
 */
export const site = {
  name: 'Valentin Frenial',
  /**
   * E-mail en deux morceaux, assemblés seulement au clic (openEmail) : il
   * n'apparaît pas en clair dans la page, ce qui gêne les robots qui
   * collectent les adresses pour le spam.
   */
  emailParts: ['valentin.frenial', 'hotmail.fr'] as const,
  linkedinUrl: 'https://www.linkedin.com/in/valentin-frenial-817a50207/',
  /** Mesure d'audience, chargée seulement si le visiteur accepte. */
  contentsquareUrl: 'https://t.contentsquare.net/uxa/4d9c13ceee18a.js',
} as const

/** Ouvre la messagerie du visiteur vers Valentin, avec un objet et un message. */
export function openEmail(subject?: string, body?: string) {
  const [user, domain] = site.emailParts
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString().replace(/\+/g, '%20')
  window.location.href = `mailto:${user}@${domain}${query ? `?${query}` : ''}`
}
