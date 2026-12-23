import { useApp } from '../lib/app'
import { Icon } from './ui'
import { Monogram, SECTIONS } from './Nav'
import { SocialLinks } from './Contact'

export default function Footer() {
  const { t, goSection } = useApp()
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Monogram size={44} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{t.footer.desc}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="mb-4 font-head text-xs uppercase tracking-[0.16em] text-muted">{t.footer.nav}</p>
            <ul className="grid gap-2.5 text-sm font-semibold">
              {SECTIONS.map((s) => <li key={s}><button onClick={() => goSection(s)} className="transition-colors hover:text-accent">{t.nav[s]}</button></li>)}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <p className="mb-4 font-head text-xs uppercase tracking-[0.16em] text-muted">{t.footer.social}</p>
            <SocialLinks compact />
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group mt-8 inline-flex items-center gap-3 rounded-full border border-line px-5 py-3 text-sm font-bold transition-colors hover:border-accent hover:text-accent">
              {t.footer.top}
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent text-on-accent transition-transform group-hover:-translate-y-0.5"><Icon name="up" size={14} /></span>
            </button>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted">
          <p>© {new Date().getFullYear()} <span className="latin" dir="ltr">Radja Sedjai</span>. {t.footer.rights}</p>
          <p className="latin" dir="ltr">Oran, DZ</p>
        </div>
      </div>
    </footer>
  )
}
