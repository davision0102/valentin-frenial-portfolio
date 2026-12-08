import { createRootRoute, Outlet } from '@tanstack/react-router'
import { NotFound } from '@/components/not-found'
import { ConsentBanner } from '@/components/consent-banner'
import { CursorDot } from '@/components/cursor-dot'
import { IntroScreen } from '@/components/intro-screen'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { useI18n } from '@/i18n/context'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  const { t } = useI18n()

  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-x-clip">
      {/* Lien caché qui apparaît au premier Tab : passe directement au contenu. */}
      <a
        href="#contenu"
        className="fixed top-3 left-3 z-[110] -translate-y-20 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform focus-visible:translate-y-0"
      >
        {t.nav.skipToContent}
      </a>
      <SiteNav />

      <main id="contenu" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>

      <SiteFooter />
      <CursorDot />
      <ConsentBanner />
      <IntroScreen />
    </div>
  )
}
