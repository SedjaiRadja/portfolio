import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { TECH } from '../lib/data'

export function Reveal({ children, className = '', delay = 0, style }: { children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>{children}</div>
}

const P = {
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.500 5.700 12 3z" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  ext: <path d="M7 17L17 7M8 7h9v9" />,
  check: <path d="M5 12.5l4.500 4.500L19 7.500" />,
  alert: <><circle cx="12" cy="12" r="9" /><path d="M12 7.500v5.500M12 16.500v.01" /></>,
  layers: <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.500l9 5 9-5" transform="translate(0 -1.500)" />,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.500h.01M7 16.500h.01" /></>,
  cart: <><circle cx="9" cy="20" r="1.500" /><circle cx="18" cy="20" r="1.500" /><path d="M2 3h3l2.500 12h11l2-8H6" /></>,
  gauge: <><path d="M4 18a9 9 0 1 1 16 0" /><path d="M12 14l4-5" /></>,
  site: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 8.500h18M6.500 6.250h.01M9 6.250h.01" /></>,
  dash: <><rect x="3" y="3" width="8" height="10" rx="1.500" /><rect x="13" y="3" width="8" height="6" rx="1.500" /><rect x="13" y="11" width="8" height="10" rx="1.500" /><rect x="3" y="15" width="8" height="6" rx="1.500" /></>,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></>,
  github: <><path d="M15 22v-4a4.800 4.800 0 0 0-1-3.500c3 0 6-2 6-5.500.08-1.250-.27-2.480-1-3.500.28-1.150.28-2.350 0-3.500 0 0-1 0-3 1.500-2.640-.5-5.360-.5-8 0C6 2 5 2 5 2c-.3 1.150-.3 2.350 0 3.500A5.400 5.400 0 0 0 4 9c0 3.500 3 5.500 6 5.500-.39.490-.68 1.050-.85 1.650-.17.600-.22 1.230-.15 1.850v4" /><path d="M9 18c-4.510 2-5-2-7-2" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-8.970 5.700a1.940 1.940 0 0 1-2.060 0L2 7" /></>,
  telegram: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />,
  whatsapp: <><path d="M7.900 20A9 9 0 1 0 4 16.100L2 22z" /><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .8c-.8-.4-1.600-1.200-2-2l.8-1-1-2z" /></>,
  pin: <><path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></>,
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500L18 18M18 6l-2.500 2.500M8.500 15.500L6 18" />,
  book: <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM4 19a2 2 0 0 1 2-2h13" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  lock: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
}
export type IconName = keyof typeof P

export function Icon({ name, size = 20, className = '', stroke = 1.6 }: { name: IconName; size?: number; className?: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {P[name]}
    </svg>
  )
}

export function TechLogo({ name, size = 28, className = '' }: { name: string; size?: number; className?: string }) {
  const [failed, setFailed] = useState(false)
  const info = TECH[name] || {}
  if (!info.slug || failed) {
    return (
      <span className={`inline-flex items-center justify-center rounded-md border border-line bg-surface2 font-head text-[10px] font-semibold text-muted ${className}`} style={{ width: size, height: size }}>
        {name === 'REST APIs' ? 'API' : name.slice(0, 2)}
      </span>
    )
  }
  const src = `https://cdn.simpleicons.org/${info.slug}${info.mono ? '/18181B' : ''}`
  return <img src={src} alt="" width={size} height={size} loading="lazy" onError={() => setFailed(true)} className={`${info.mono ? 'dark:invert' : ''} ${className}`} style={{ width: size, height: size }} />
}

/** Renders a fixed 800×500 canvas scaled to its container width. */
export function Scaled({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(0.5)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setS(e.contentRect.width / 800))
    ro.observe(el)
    setS(el.clientWidth / 800)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={ref} className={`relative aspect-[8/5] w-full overflow-hidden ${className}`} dir="ltr">
      <div style={{ width: 800, height: 500, transform: `scale(${s})`, transformOrigin: 'top left' }} className="absolute left-0 top-0">{children}</div>
    </div>
  )
}

export function SectionHead({ eyebrow, title, className = '' }: { eyebrow: string; title: string; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-4 font-head text-xs font-medium uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">{title}</h2>
    </div>
  )
}

export function LinkChip({ label, url, note, icon }: { label: string; url: string; note: string; icon: IconName }) {
  const base = 'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors'
  if (url) return <a href={url} target="_blank" rel="noreferrer" className={`${base} border-line bg-surface text-fg hover:border-accent hover:text-accent`}><Icon name={icon} size={14} />{label}</a>
  return <span aria-disabled="true" title={note} className={`${base} cursor-not-allowed border-dashed border-line text-muted`}><Icon name={icon} size={14} />{label}<span className="font-normal opacity-70">· {note}</span></span>
}
