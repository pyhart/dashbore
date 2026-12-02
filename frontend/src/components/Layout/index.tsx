import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { useUIStore } from '../../store/uiStore'
import { useTheme } from '../../lib/theme'
import ConfigModal from '../ConfigModal'
import {
  IconHome, IconStudio, IconAdmin, IconPhone, IconSpark, IconSettings, IconLogout,
  IconSearch, IconBell, IconSun, IconMoon, IconMenu,
} from '../../icons'

const TITLES: Record<string, string> = {
  '/dashboard': 'Overview', '/studio': 'Voice Studio', '/ultravox': 'Ultravox',
  '/gemini': 'Gemini Live', '/admin': 'Administration',
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { user, logout, isAdmin } = useAuthStore()
  const { theme, toggleTheme } = useTheme()
  const { configModalOpen, configModalHighlightProvider, openConfigModal, closeConfigModal } = useUIStore()
  const [open, setOpen] = useState(false)

  const groups = [
    { label: 'Workspace', items: [
      { to: '/dashboard', label: 'Overview', icon: IconHome },
      { to: '/studio', label: 'Voice Studio', icon: IconStudio },
    ]},
    { label: 'Channels', items: [
      { to: '/ultravox', label: 'Ultravox', icon: IconPhone },
      { to: '/gemini', label: 'Gemini Live', icon: IconSpark },
    ]},
    ...(isAdmin() ? [{ label: 'System', items: [{ to: '/admin', label: 'Administration', icon: IconAdmin }] }] : []),
  ]

  const nav = (
    <>
      <div className="h-14 flex items-center gap-2.5 px-5 border-b border-white/10">
        <div className="w-7 h-7 rounded-md bg-primary grid place-items-center text-white text-sm font-bold">V</div>
        <span className="text-white font-semibold tracking-tight">VoiceDesk</span>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="px-2 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/40">{g.label}</p>
            {g.items.map(({ to, label, icon: Icon }) => {
              const active = pathname === to
              return (
                <Link key={to} to={to} onClick={() => setOpen(false)}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors ${
                    active ? 'bg-primary text-white' : 'text-white/65 hover:text-white hover:bg-white/8'}`}>
                  <Icon className="text-base" /> {label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
      <div className="p-3 border-t border-white/10">
        <button onClick={() => openConfigModal()}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm text-white/65 hover:text-white hover:bg-white/8">
          <IconSettings className="text-base" /> API Keys
        </button>
        <div className="flex items-center gap-2.5 px-2.5 pt-3">
          <div className="w-8 h-8 rounded-full bg-white/10 grid place-items-center text-white text-xs font-semibold uppercase">
            {user?.email?.[0] ?? 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-white truncate">{user?.email}</p>
            <p className="text-[10px] text-white/45 capitalize">{user?.role}</p>
          </div>
          <button title="Sign out" onClick={() => { logout(); navigate('/login', { replace: true }) }}
            className="text-white/55 hover:text-white"><IconLogout className="text-base" /></button>
        </div>
      </div>
    </>
  )

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="hidden lg:flex w-60 shrink-0 flex-col bg-[#0a0a0a] sticky top-0 h-screen">{nav}</aside>
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <aside className="w-60 flex flex-col bg-[#0a0a0a]">{nav}</aside>
          <div className="flex-1 bg-black/50" onClick={() => setOpen(false)} />
        </div>
      )}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 sticky top-0 z-30 bg-card/90 backdrop-blur border-b border-border flex items-center gap-3 px-4 sm:px-6">
          <button className="lg:hidden text-foreground" onClick={() => setOpen(true)}><IconMenu className="text-xl" /></button>
          <h1 className="text-sm font-semibold text-foreground">{TITLES[pathname] ?? 'VoiceDesk'}</h1>
          <div className="hidden md:flex items-center gap-2 ml-6 flex-1 max-w-sm h-9 px-3 rounded-md bg-muted text-muted-foreground">
            <IconSearch className="text-base" />
            <input placeholder="Search calls, models, users…  ⌘K" className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground" />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <button className="w-9 h-9 grid place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><IconBell className="text-lg" /></button>
            <button onClick={toggleTheme} className="w-9 h-9 grid place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              {theme === 'light' ? <IconMoon className="text-lg" /> : <IconSun className="text-lg" />}
            </button>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
      {configModalOpen && <ConfigModal onClose={closeConfigModal} highlightProvider={configModalHighlightProvider} />}
    </div>
  )
}
