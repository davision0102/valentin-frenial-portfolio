import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { site } from '@/config/site'
import { ConsentBanner } from './consent-banner'

const script = () =>
  document.querySelector(`script[src="${site.contentsquareUrl}"]`)

describe('ConsentBanner', () => {
  beforeEach(() => {
    localStorage.clear()
    script()?.remove()
  })

  it('ne charge rien tant que le visiteur n’a pas choisi', () => {
    render(<ConsentBanner />)
    expect(screen.getByRole('button', { name: 'Accepter' })).toBeVisible()
    expect(script()).toBeNull()
  })

  it('charge Contentsquare après « Accepter » et s’en souvient', async () => {
    const user = userEvent.setup()
    render(<ConsentBanner />)
    await user.click(screen.getByRole('button', { name: 'Accepter' }))
    expect(script()).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Accepter' })).toBeNull()
    expect(localStorage.getItem('consentement-audience')).toBe('accepte')
  })

  it('ne charge rien après « Refuser » et ne redemande pas', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<ConsentBanner />)
    await user.click(screen.getByRole('button', { name: 'Refuser' }))
    expect(script()).toBeNull()
    unmount()
    render(<ConsentBanner />)
    expect(screen.queryByRole('button', { name: 'Refuser' })).toBeNull()
  })
})
