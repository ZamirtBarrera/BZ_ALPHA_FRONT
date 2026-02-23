import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, Globe } from 'lucide-react'

const navLinks = [
  { to: '/', key: 'dashboard' },
  { to: '/history', key: 'history' },
  { to: '/technology', key: 'technology' },
  { to: '/documentation', key: 'documentation' },
  { to: '/performance', key: 'performance' },
]

function NavLinkStyle({ isActive }) {
  return isActive
    ? 'font-mono text-sm font-medium text-emerald-400'
    : 'font-mono text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors'
}

function Layout() {
  const { t, i18n } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleLanguage = () => {
    const next = i18n.language === 'es' ? 'en' : 'es'
    i18n.changeLanguage(next)
  }

  return (
    <div className="min-h-screen bg-black text-slate-200">
      <header className="sticky top-0 z-50 border-b border-slate-800/50 bg-slate-900/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <NavLink to="/" className="shrink-0 font-mono text-lg font-bold tracking-tight text-white md:text-xl">
            <span className="text-emerald-400">BZ</span> ALPHA
          </NavLink>

          {/* Desktop: nav + language */}
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map(({ to, key }) => (
              <NavLink
                key={key}
                to={to}
                className={({ isActive }) => NavLinkStyle({ isActive })}
                end={to === '/'}
              >
                {t(`nav.${key}`)}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
              aria-label={t('nav.changeLanguage')}
            >
              <Globe className="h-4 w-4" />
              {i18n.language === 'es' ? 'EN' : 'ES'}
            </button>
          </nav>

          {/* Mobile: hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:border-slate-600 hover:text-slate-200 md:hidden"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-slate-800/50 bg-slate-900/95 px-4 py-4 backdrop-blur-md md:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map(({ to, key }) => (
                <NavLink
                  key={key}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 font-mono text-sm ${isActive ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}`
                  }
                  end={to === '/'}
                >
                  {t(`nav.${key}`)}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  toggleLanguage()
                  setMobileOpen(false)
                }}
                className="mt-2 flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 font-mono text-sm text-slate-300 hover:border-emerald-500/50 hover:text-emerald-400"
              >
                <Globe className="h-4 w-4" />
                {t('nav.changeLanguage')} — {i18n.language === 'es' ? 'EN' : 'ES'}
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
