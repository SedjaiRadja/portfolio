import { useState } from 'react'
import { useApp } from '../lib/app'
import { SKILLS } from '../lib/data'
import { Icon, Reveal, SectionHead, TechLogo, type IconName } from './ui'

export function About() {
  const { t } = useApp()
  return (
    <section id="about" className="border-y border-line bg-surface py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <SectionHead eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="latin mt-10 hidden font-display text-[9rem] leading-none text-line lg:block" aria-hidden dir="ltr">RS</div>
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal delay={80}>
            <p className="font-head text-xl leading-relaxed sm:text-2xl">{t.about.p1}</p>
            {(t.about.p2 || t.about.p3) && (
              <div className="mt-8 grid gap-6 text-[15px] leading-relaxed text-muted sm:grid-cols-2">
                {t.about.p2 && <p>{t.about.p2}</p>}
                {t.about.p3 && <p>{t.about.p3}</p>}
              </div>
            )}
          </Reveal>
          <dl className="mt-12 grid grid-cols-1 border-t border-line sm:grid-cols-2">
            {t.about.facts.map(([k, v], i) => (
              <Reveal key={k} delay={i * 70} className={`border-b border-line py-5 sm:px-0 ${i % 2 ? 'sm:ps-8 sm:border-s' : ''}`}>
                <dt className="mb-1.5 flex items-center gap-2 font-head text-[11px] uppercase tracking-[0.16em] text-muted"><span className="latin text-accent">0{i + 1}</span>{k}</dt>
                <dd className="font-head text-lg">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Tile({ name, tag }: { name: string; tag?: boolean }) {
  const { t } = useApp()
  const [on, setOn] = useState(false)
  return (
    <button onClick={() => setOn((o) => !o)} onBlur={() => setOn(false)} aria-label={name} aria-pressed={on} className="group relative flex size-[84px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent focus-visible:border-accent sm:size-24">
      <span className={`transition-all duration-300 group-hover:-translate-y-2.5 group-focus-visible:-translate-y-2.5 ${on ? '-translate-y-2.5' : ''}`}>
        <span className={`block grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0 ${on ? '!grayscale-0' : ''}`}><TechLogo name={name} size={32} /></span>
      </span>
      <span className={`absolute inset-x-1 bottom-2 truncate text-center text-[10px] font-bold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 ${on ? 'translate-y-0 opacity-100' : 'translate-y-2'}`}>{name}</span>
      {tag && <span className="absolute end-1.5 top-1.5 rounded bg-surface2 px-1 text-[8px] font-bold uppercase text-muted">{t.skills.coursework}</span>}
    </button>
  )
}

export function Skills() {
  const { t } = useApp()
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead eyebrow={t.skills.eyebrow} title={t.skills.title} />
          <p className="max-w-xs text-sm text-muted">{t.skills.hint}</p>
        </Reveal>
        <div className="mt-14 border-t border-line">
          {SKILLS.map((c, i) => (
            <Reveal key={c.key} delay={i * 50} className="grid gap-5 border-b border-line py-7 md:grid-cols-[220px_1fr] md:items-center">
              <h3 className="font-head text-lg"><span className="latin me-3 text-xs text-accent">0{i + 1}</span>{t.skills.cats[c.key]}</h3>
              <div className="flex flex-wrap gap-3">{c.items.map((s) => <Tile key={s.n} name={s.n} tag={s.tag} />)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const ICONS: IconName[] = ['layers', 'layout', 'server', 'cart', 'gauge', 'site', 'dash']

export function Services() {
  const { t } = useApp()
  return (
    <section id="services" className="border-y border-line bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal><SectionHead eyebrow={t.services.eyebrow} title={t.services.title} /></Reveal>
        <ul className="mt-14 border-t border-line">
          {t.services.items.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 40}>
              <li className="group grid items-center gap-x-8 gap-y-2 border-b border-line py-6 transition-colors hover:bg-surface2/60 md:grid-cols-[60px_1fr_1.2fr_auto] md:px-4">
                <span className="latin font-head text-xs text-muted" dir="ltr">0{i + 1}</span>
                <h3 className="flex items-center gap-3 font-head text-xl"><Icon name={ICONS[i]} className="shrink-0 text-accent" />{title}</h3>
                <p className="text-sm leading-relaxed text-muted md:text-[15px]">{desc}</p>
                <Icon name="arrow" className="hidden text-muted opacity-0 transition-all duration-300 group-hover:text-accent group-hover:opacity-100 md:block rtl:-scale-x-100" />
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
