import { useRef, useState } from 'react'
import { useApp } from '../lib/app'
import { PROJECTS, type Shot } from '../lib/data'
import { Icon, LinkChip, Reveal, TechLogo } from './ui'
import { Mock } from './Mocks'

function H({ n, children }: { n: string; children: string }) {
  return <h2 className="mb-8 flex items-baseline gap-4 font-display text-2xl sm:text-3xl"><span className="latin font-head text-xs text-accent">{n}</span>{children}</h2>
}

function Gallery({ shots, label }: { shots: Shot[]; label: string }) {
  const [i, setI] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const cur = shots[i]
  const select = (next: number) => {
    setI(next)
    requestAnimationFrame(() => {
      const card = track.current?.children[next] as HTMLElement | undefined
      if (card && track.current) {
        track.current.scrollTo({ left: card.offsetLeft - track.current.offsetLeft, behavior: 'smooth' })
      }
    })
  }
  const move = (dir: -1 | 1) => select((i + dir + shots.length) % shots.length)

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)]">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5" dir="ltr">
          <i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" />
          <span className="latin ms-3 font-head text-[11px] text-muted">{label} — 0{i + 1}</span>
        </div>
        <div key={i} className="page-in"><Mock kind={cur.kind} v={cur.v} img={cur.img} /></div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-accent hover:text-accent active:scale-95">
          <Icon name="arrow" size={16} className="rotate-180 rtl:rotate-0" />
        </button>
        <div ref={track} dir="ltr" className="no-scrollbar flex min-w-0 flex-1 snap-x snap-mandatory flex-nowrap gap-3 overflow-x-auto scroll-smooth sm:gap-4">
          {shots.map((s, k) => (
            <button key={k} type="button" onClick={() => select(k)} aria-label={`${label} ${k + 1}`} aria-current={k === i} className={`w-full shrink-0 snap-start overflow-hidden rounded-xl border-2 transition-all duration-300 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)] ${k === i ? 'border-accent' : 'border-line opacity-60 grayscale hover:opacity-100 hover:grayscale-0'}`}>
              <Mock kind={s.kind} v={s.v} img={s.img} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next image" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-accent hover:text-accent active:scale-95">
          <Icon name="arrow" size={16} className="rtl:rotate-180" />
        </button>
      </div>
    </div>
  )
}

export default function CaseStudy({ id }: { id: string }) {
  const { t } = useApp()
  const idx = PROJECTS.findIndex((p) => p.id === id)
  if (idx < 0) return <div className="px-6 pb-24 pt-40 text-center"><a href="#/" className="text-accent">{t.case.back}</a></div>
  const p = PROJECTS[idx]
  const next = PROJECTS[(idx + 1) % PROJECTS.length]
  const it = t.projectItems[p.id]
  const allure = p.id === 'allure'
  const digitalMenu = p.id === 'menu'
  const velora = p.id === 'velora'
  const groupedStack = allure || digitalMenu || velora
  const sf = p.shots.filter((s) => s.group === 'storefront')
  const ad = p.shots.filter((s) => s.group === 'admin')

  return (
    <article className="page-in pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <a href="#/projects" onClick={(e) => { e.preventDefault(); location.hash = '#/'; setTimeout(() => document.getElementById('projects')?.scrollIntoView(), 120) }} className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent">
          <Icon name="arrow" size={16} className="rotate-180 transition-transform group-hover:-translate-x-1 rtl:rotate-0 rtl:group-hover:translate-x-1" />{t.case.back}
        </a>

        {/* 1 — Hero */}
        <header className="mt-10">
          <p className="mb-4 font-head text-xs uppercase tracking-[0.18em] text-accent">{it.type}</p>
          <h1 className="latin font-display text-5xl leading-none sm:text-7xl lg:text-8xl" dir="ltr" style={{ textAlign: 'start' }}>{p.name}</h1>
          <p className="mt-8 max-w-2xl font-head text-xl leading-relaxed sm:text-2xl">{it.intro}</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
            {[[t.case.type, it.type], [t.case.year, digitalMenu || velora ? it.year : t.case.yearVal], [t.case.status, digitalMenu || velora ? it.status : t.case.statusVal], [t.case.stackLabel, p.stack.slice(0, 3).join(' · ')]].map(([k, v]) => (
              <div key={k}><dt className="mb-1 font-head text-[11px] uppercase tracking-[0.14em] text-muted">{k}</dt><dd className="text-sm font-semibold">{v}</dd></div>
            ))}
          </dl>
        </header>
        <Reveal className="mt-12">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)]"><Mock kind={p.hero.kind} v={p.hero.v} img={p.hero.img} /></div>
            {allure && <div className="absolute -bottom-6 end-4 hidden w-[42%] overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow)] sm:block"><Mock kind="admin" v={0} img={ad[0]?.img} /></div>}
          </div>
        </Reveal>

        {/* 2 & 3 — Overview, Role */}
        <div className="mt-28 grid gap-16 lg:grid-cols-2">
          <Reveal><H n="01">{t.case.overview}</H><p className="whitespace-pre-line leading-relaxed text-muted">{it.overview}</p></Reveal>
          <Reveal delay={80}>
            <H n="02">{t.case.role}</H>
            <ul className="border-t border-line">{it.role.map((r) => <li key={r} className="flex gap-3 border-b border-line py-3.5 text-[15px]"><Icon name="check" size={16} className="mt-1 shrink-0 text-accent" />{r}</li>)}</ul>
          </Reveal>
        </div>

        {/* Allure — three repositories */}
        {allure && (
          <Reveal className="mt-28">
            <div className="rounded-3xl border border-line bg-surface p-6 sm:p-10">
              <p className="mb-3 font-head text-xs uppercase tracking-[0.18em] text-accent">Allure</p>
              <h2 className="font-display text-2xl sm:text-4xl">{t.case.two}</h2>
              <p className="mt-5 max-w-3xl leading-relaxed text-muted">{t.case.twoText}</p>
              <div className="mt-10 grid gap-8 lg:grid-cols-3">
                {[{ k: 'store' as const, title: t.case.storefront, text: t.case.sfText, priv: false, img: sf[0]?.img }, { k: 'admin' as const, title: t.case.admin, text: t.case.adText, priv: true, img: ad[0]?.img }, { k: 'backend' as const, title: t.case.backendTitle, text: t.case.backendText, priv: false }].map((c) => (
                  <div key={c.k}>
                    {c.k !== 'backend' && <div className="overflow-hidden rounded-xl border border-line"><Mock kind={c.k} v={0} img={c.img} /></div>}
                    <h3 className="mt-5 flex flex-wrap items-center gap-3 font-head text-xl">{c.title}
                      {c.priv && <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold text-muted"><Icon name="lock" size={12} />{t.case.private}</span>}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* 4 — Tech Stack */}
        <Reveal className="mt-28">
          <H n="03">{t.case.stack}</H>
          {groupedStack ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {Object.values(allure ? t.case.techGroups : it.techGroups).map(([title, items]) => (
                <div key={title} className="rounded-2xl border border-line bg-surface p-5">
                  <h3 className="mb-4 font-head text-sm font-bold">{title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {(items as string[]).map((s) => <li key={s} className="flex items-center gap-2 rounded-lg border border-line bg-surface2 px-3 py-2 text-xs font-bold"><TechLogo name={s} size={18} />{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <ul className="flex flex-wrap gap-3">
              {p.stack.map((s) => <li key={s} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-bold"><TechLogo name={s} size={24} />{s}</li>)}
            </ul>
          )}
        </Reveal>

        {/* 5 — Features */}
        <div className="mt-28">
          <Reveal><H n="04">{t.case.features}</H></Reveal>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {it.features.map(([a, b], i) => (
              <Reveal key={a} delay={i * 60} className="bg-surface p-7">
                <span className="latin font-head text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-3 font-head text-xl">{a}</h3><p className="mt-2 text-[15px] text-muted">{b}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 6 — Challenges */}
        <div className="mt-28">
          <Reveal><H n="05">{t.case.challenges}</H></Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            {it.challenges.map(([title, c, s]) => (
              <Reveal key={title} className="rounded-2xl border border-line bg-surface p-7">
                <h3 className="font-head text-xl">{title}</h3>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{t.case.challenge}</p><p className="mt-1.5 text-[15px] text-muted">{c}</p>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">{t.case.solution}</p><p className="mt-1.5 text-[15px]">{s}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 7 — Gallery */}
        <div className="mt-28">
          <Reveal><H n="06">{t.case.gallery}</H></Reveal>
          {allure ? (
            <div className="grid gap-16">
              <Reveal><h3 className="mb-5 font-head text-lg">{t.case.storefront}</h3><Gallery shots={sf} label={t.case.storefront} /></Reveal>
              <Reveal><h3 className="mb-5 flex flex-wrap items-center gap-3 font-head text-lg">{t.case.admin}<span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold text-muted"><Icon name="lock" size={12} />{t.case.private}</span></h3><Gallery shots={ad} label={t.case.admin} /></Reveal>
            </div>
          ) : <Reveal><Gallery shots={p.shots} label={t.case.shot} /></Reveal>}
          {!allure && <p className="mt-6 text-xs text-muted">{t.case.placeholderNote}</p>}
        </div>

        {/* 8 — Links */}
        <Reveal className="mt-28">
          <H n="07">{t.case.links}</H>
          <div className="flex flex-wrap gap-3">
            <LinkChip label={allure ? `${t.projects.live} — ${t.case.storefront}` : t.projects.live} url={p.live} note={t.case.liveNote} icon="ext" />
            {allure && p.repos ? (
              <>
                <LinkChip label={`${t.projects.github} — ${t.case.repositories[1]}`} url={p.repos.frontend} note={t.case.ghNote} icon="github" />
                <LinkChip label={`${t.projects.github} — ${t.case.repositories[2]}`} url={p.repos.dashboard} note={t.case.ghNote} icon="github" />
                <LinkChip label={`${t.projects.github} — ${t.case.repositories[3]}`} url={p.repos.backend} note={t.case.ghNote} icon="github" />
              </>
            ) : <LinkChip label={t.projects.github} url={p.github} note={t.case.ghNote} icon="github" />}
          </div>
        </Reveal>

        <a href={`#/project/${next.id}`} className="group mt-28 flex items-center justify-between gap-6 rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent sm:p-10">
          <div><p className="mb-2 font-head text-xs uppercase tracking-[0.16em] text-muted">{t.case.next}</p><p className="latin font-display text-3xl sm:text-5xl" dir="ltr">{next.name}</p></div>
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-transform group-hover:scale-110"><Icon name="arrow" className="rtl:-scale-x-100" /></span>
        </a>
      </div>
    </article>
  )
}
