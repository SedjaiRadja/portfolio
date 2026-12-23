import { useEffect, useRef, useState } from 'react'
import { AppProvider, useApp } from './lib/app'
import Nav, { Monogram } from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import { About, Skills, Services } from './components/Sections'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CaseStudy from './components/CaseStudy'

function Intro() {
  const [phase, setPhase] = useState<'show' | 'leave' | 'done'>(() => {
    try { return sessionStorage.getItem('rs-intro') ? 'done' : 'show' } catch { return 'show' }
  })
  useEffect(() => {
    if (phase !== 'show') return
    try { sessionStorage.setItem('rs-intro', '1') } catch { /* ignore */ }
    const a = setTimeout(() => setPhase('leave'), 1400)
    const b = setTimeout(() => setPhase('done'), 2050)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [phase])
  if (phase === 'done') return null
  return (
    <div aria-hidden className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-bg transition-all duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${phase === 'leave' ? '-translate-y-full' : ''}`}>
      <div className={`transition-opacity duration-300 ${phase === 'leave' ? 'opacity-0' : ''}`}>
        <div className="latin font-display text-6xl tracking-tight" dir="ltr">R<span className="text-accent">S</span></div>
        <div className="mt-5 h-px w-40 overflow-hidden bg-line"><div className="h-px origin-left bg-accent" style={{ animation: 'progress 1.2s cubic-bezier(.6,0,.2,1) forwards' }} /></div>
      </div>
    </div>
  )
}

function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0, hover = false, shown = false
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY
      hover = !!(e.target as Element)?.closest?.('a,button,input,textarea,select,[role=button]')
      if (!shown) { shown = true; rx = x; ry = y; dot.current!.style.opacity = '1'; ring.current!.style.opacity = '1' }
    }
    const tick = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      dot.current!.style.transform = `translate(${x - 3}px, ${y - 3}px) scale(${hover ? 0 : 1})`
      ring.current!.style.transform = `translate(${rx - 16}px, ${ry - 16}px) scale(${hover ? 1.5 : 1})`
      ring.current!.style.background = hover ? 'color-mix(in srgb, var(--accent) 14%, transparent)' : 'transparent'
      raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', move)
    raf = requestAnimationFrame(tick)
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div className="pointer-events-none hidden [@media(pointer:fine)]:block" aria-hidden>
      <div ref={ring} className="fixed left-0 top-0 z-[90] size-8 rounded-full border border-accent opacity-0 transition-[background,opacity] duration-200" />
      <div ref={dot} className="fixed left-0 top-0 z-[90] size-1.5 rounded-full bg-accent opacity-0 transition-transform duration-100" />
    </div>
  )
}

function Shell() {
  const { route, lang } = useApp()
  return (
    <>
      <Intro />
      <Cursor />
      <Nav />
      <main key={lang} className="lang-swap">
        {route.name === 'home' ? (
          <>
            <Hero /><Projects /><About /><Skills /><Services /><Contact />
          </>
        ) : <CaseStudy key={route.id} id={route.id} />}
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return <AppProvider><Shell /></AppProvider>
}
