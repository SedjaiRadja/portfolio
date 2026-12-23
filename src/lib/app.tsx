import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dicts, type Dict, type Lang } from './i18n'

type Theme = 'dark' | 'light'
export type Route = { name: 'home' } | { name: 'project'; id: string }

type Ctx = {
  lang: Lang; setLang: (l: Lang) => void; theme: Theme; toggleTheme: () => void
  t: Dict; rtl: boolean; route: Route; goSection: (id: string) => void
}
const C = createContext<Ctx>(null as unknown as Ctx)
export const useApp = () => useContext(C)

const parse = (): Route => {
  const m = location.hash.match(/^#\/project\/([\w-]+)/)
  return m ? { name: 'project', id: m[1] } : { name: 'home' }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (document.documentElement.lang as Lang) || 'en')
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'))
  const [route, setRoute] = useState<Route>(parse)

  useEffect(() => {
    const on = () => { setRoute(parse()); if (parse().name === 'project') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }) }
    addEventListener('hashchange', on)
    if (parse().name === 'project') window.scrollTo(0, 0)
    return () => removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem('rs-lang', l) } catch { /* ignore */ } }, [])
  const toggleTheme = useCallback(() => {
    const root = document.documentElement
    root.classList.add('theme-anim')
    const next: Theme = root.classList.contains('dark') ? 'light' : 'dark'
    root.classList.toggle('dark', next === 'dark')
    setTheme(next)
    try { localStorage.setItem('rs-theme', next) } catch { /* ignore */ }
    setTimeout(() => root.classList.remove('theme-anim'), 400)
  }, [])

  const goSection = useCallback((id: string) => {
    const scroll = () => {
      if (id === 'home') return window.scrollTo({ top: 0, behavior: 'smooth' })
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (parse().name !== 'home') { location.hash = '#/'; setTimeout(scroll, 120) } else scroll()
  }, [])

  const value = useMemo(() => ({ lang, setLang, theme, toggleTheme, t: dicts[lang], rtl: lang === 'ar', route, goSection }), [lang, setLang, theme, toggleTheme, route, goSection])
  return <C.Provider value={value}>{children}</C.Provider>
}
