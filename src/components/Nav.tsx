import { useEffect, useState } from 'react'
import { useApp } from '../lib/app'
import { Icon } from './ui'
import type { Lang } from '../lib/i18n'

export const SECTIONS = ['home', 'projects', 'about', 'skills', 'services', 'contact'] as const
const LANGS: { id: Lang; short: string; name: string }[] = [
  { id: 'en', short: 'EN', name: 'English' }, { id: 'fr', short: 'FR', name: 'Français' }, { id: 'ar', short: 'AR', name: 'العربية' },
]

export function Monogram({ size = 36 }: { size?: number }) {
  return (
    <span className="latin inline-flex items-center justify-center rounded-[10px] border border-line bg-surface font-display tracking-tight text-fg" style={{ width: size, height: size, fontSize: size * 0.4 }} dir="ltr">
      R<span className="text-accent">S</span>
    </span>
  )
}

function NavLogo({ size = 36 }: { size?: number }) {
  const { theme } = useApp()
  return (
    <span className="inline-flex items-center justify-center overflow-hidden rounded-[10px] border border-line bg-surface" style={{ width: size, height: size }} dir="ltr">
      <img src={theme === 'dark' ? '/logo-white.png' : '/logo-black.png'} alt="" width={size} height={size} className="size-full object-contain" />
    </span>
  )
}

export default function Nav() {
  const { t, lang, setLang, theme, toggleTheme, route, goSection } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const on = () => {
      setScrolled(scrollY > 24)
      if (route.name !== 'home') return
      let cur = 'home'
      for (const id of SECTIONS) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id }
      setActive(cur)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [route])

  useEffect(() => {
    if (!langOpen) return
    const close = () => setLangOpen(false)
    const t = setTimeout(() => addEventListener('click', close), 0)
    return () => { clearTimeout(t); removeEventListener('click', close) }
  }, [langOpen])

  const go = (id: string) => { setOpen(false); goSection(id) }
  const btn = 'inline-flex h-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent'

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav aria-label="Main" className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border px-3 py-2 transition-all duration-300 sm:px-4 ${scrolled || open ? 'border-line bg-surface/80 shadow-[var(--shadow)] backdrop-blur-xl' : 'border-transparent bg-transparent'}`}>
        <a href="#/" onClick={(e) => { e.preventDefault(); go('home') }} aria-label="Radja Sedjai — Home"><NavLogo /></a>

        <ul className="hidden items-center gap-1 lg:flex">
          {SECTIONS.map((s) => {
            const on = route.name === 'home' && active === s
            return (
              <li key={s}>
                <button onClick={() => go(s)} aria-current={on ? 'true' : undefined} className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${on ? 'text-accent' : 'text-muted hover:text-fg'}`}>
                  {t.nav[s]}
                  <span className={`absolute inset-x-3.5 -bottom-0.5 h-px bg-accent transition-transform duration-300 ${on ? 'scale-x-100' : 'scale-x-0'}`} />
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button onClick={(e) => { e.stopPropagation(); setLangOpen((o) => !o) }} aria-haspopup="listbox" aria-expanded={langOpen} aria-label={t.nav.language} className={`${btn} gap-1.5 px-3 text-xs font-bold`}>
              <Icon name="globe" size={15} />{LANGS.find((l) => l.id === lang)!.short}
            </button>
            {langOpen && (
              <ul role="listbox" className="page-in absolute end-0 top-11 w-36 overflow-hidden rounded-xl border border-line bg-surface p-1 shadow-[var(--shadow)]">
                {LANGS.map((l) => (
                  <li key={l.id} role="option" aria-selected={l.id === lang}>
                    <button onClick={() => setLang(l.id)} className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-surface2 ${l.id === lang ? 'text-accent' : 'text-fg'}`}>
                      {l.name}{l.id === lang && <Icon name="check" size={14} />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button onClick={toggleTheme} aria-label={t.nav.theme} className={`${btn} w-9`}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
          </button>
          <button onClick={() => setOpen((o) => !o)} aria-label={t.nav.menu} aria-expanded={open} className={`${btn} w-9 lg:hidden`}>
            <Icon name={open ? 'x' : 'menu'} size={16} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="page-in mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-line bg-surface/95 p-2 shadow-[var(--shadow)] backdrop-blur-xl lg:hidden">
          {SECTIONS.map((s, i) => (
            <button key={s} onClick={() => go(s)} className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-start font-head text-lg transition-colors hover:bg-surface2 ${active === s && route.name === 'home' ? 'text-accent' : ''}`}>
              {t.nav[s]}<span className="text-xs text-muted">0{i + 1}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
