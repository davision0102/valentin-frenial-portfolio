import { useEffect, useState } from 'react'
import { useI18n } from '@/i18n/context'
import {
  CONSENT_RESET_EVENT,
  loadContentsquare,
  readConsent,
  saveConsent,
  type ConsentChoice,
} from '@/lib/consent'
import { button, card, label } from '@/lib/ui'
import { cn } from '@/lib/utils'

/**
 * Bannière de consentement, en bas de l'écran : tant que le visiteur n'a pas
 * choisi, Contentsquare n'est pas chargé. « Refuser » est aussi visible et
 * aussi simple que « Accepter ». Le lien « Gérer les cookies » du pied de page
 * la fait revenir.
 */
export function ConsentBanner() {
  const { t } = useI18n()
  const c = t.consent
  // Ouverte tant que le visiteur n'a pas encore choisi.
  const [open, setOpen] = useState(() => readConsent() === null)

  useEffect(() => {
    if (readConsent() === 'accepte') loadContentsquare()

    const reopen = () => setOpen(true)
    window.addEventListener(CONSENT_RESET_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_RESET_EVENT, reopen)
  }, [])

  if (!open) return null

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice)
    setOpen(false)
  }

  return (
    <section
      aria-label={c.label}
      className={cn(
        card,
        'fixed inset-x-3 bottom-3 z-[90] animate-in p-5 shadow-xl shadow-foreground/10 duration-300 fade-in slide-in-from-bottom-2 motion-reduce:animate-none sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-sm',
      )}
    >
      <p className={cn(label, 'text-brand')}>{c.label}</p>
      <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground">
        {c.text}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => choose('refuse')}
          className={button('outline', 'sm')}
        >
          {c.refuse}
        </button>
        <button
          type="button"
          onClick={() => choose('accepte')}
          className={button('solid', 'sm')}
        >
          {c.accept}
        </button>
      </div>
    </section>
  )
}
