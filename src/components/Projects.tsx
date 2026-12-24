import { useRef, useState } from 'react'
import { useApp } from '../lib/app'
import { PROJECTS } from '../lib/data'
import { Icon, LinkChip, Reveal, SectionHead, TechLogo } from './ui'
import { Mock } from './Mocks'

export default function Projects() {
  const { t, rtl } = useApp()
  const sc = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)

  const by = (dir: 1 | -1) => {
    const el = sc.current!
    const card = el.querySelector('article')!.clientWidth + 24
    el.scrollBy({ left: dir * card * (rtl ? -1 : 1), behavior: 'smooth' })
  }
  const onScroll = () => {
    const el = sc.current!
    const max = el.scrollWidth - el.clientWidth
    setP(max > 0 ? Math.abs(el.scrollLeft) / max : 0)
  }

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={t.projects.eyebrow} title={t.projects.title} />
          <div className="flex items-center gap-4">
            <span className="hidden text-xs text-muted sm:block">{t.projects.hint}</span>
            <div className="flex gap-2">
              {([-1, 1] as const).map((d) => (
                <button key={d} onClick={() => by(d)} aria-label={d < 0 ? t.projects.prev : t.projects.next} className="inline-flex size-11 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-accent hover:text-accent active:scale-95">
                  <Icon name="arrow" className={d < 0 ? 'rotate-180 rtl:rotate-0' : 'rtl:rotate-180'} size={18} />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div ref={sc} onScroll={onScroll} tabIndex={0} aria-label={t.projects.title} className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]" style={{ scrollPaddingInline: 'max(1.25rem, calc((100vw - 72rem)/2 + 2rem))' }}>
        {PROJECTS.map((pr, i) => {
          const item = t.projectItems[pr.id]
          return (
            <article key={pr.id} className="group relative w-[84vw] shrink-0 snap-start sm:w-[560px] lg:w-[640px]">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-accent/60">
                <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5" dir="ltr">
                  <i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" /><i className="size-2 rounded-full bg-line" />
                  <span className="latin ms-3 font-head text-[11px] text-muted">0{i + 1} / 0{PROJECTS.length}</span>
                </div>
                <div className="relative overflow-hidden bg-surface2 grayscale-[.9] transition-[filter,transform] duration-700 group-hover:grayscale-0 [@media(pointer:coarse)]:grayscale-0">
                  <div className="transition-transform duration-700 group-hover:scale-[1.03]"><Mock kind={pr.hero.kind} v={pr.hero.v} img={pr.hero.img} /></div>
                  {pr.id === 'allure' && (
                    <div className="absolute bottom-0 end-0 w-[46%] translate-y-[8%] overflow-hidden rounded-ss-xl border-s border-t border-line shadow-[var(--shadow)]" aria-hidden><Mock kind="admin" v={0} img={pr.shots.find((shot) => shot.group === 'admin')?.img} /></div>
                  )}
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="mb-2 font-head text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{item.type}</p>
                      <h3 className="latin font-display text-3xl">
                        <a href={`#/project/${pr.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8">{pr.name}</a>
                      </h3>
                    </div>
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-fg transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent" aria-hidden>
                      <Icon name="arrow" size={18} className="-rotate-45 rtl:rotate-[225deg]" />
                    </span>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{item.desc}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {pr.stack.map((s) => <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-surface2 px-3 py-1 text-xs font-semibold"><TechLogo name={s} size={13} />{s}</li>)}
                  </ul>
                  <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                    <LinkChip label={t.projects.live} url={pr.live} note={t.projects.soon} icon="ext" />
                    <LinkChip label={t.projects.github} url={pr.github} note={t.projects.soon} icon="github" />
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mx-auto mt-6 max-w-6xl px-5 sm:px-8">
        <div className="h-px w-full bg-line"><div className="h-px origin-left bg-accent transition-[width] duration-200 rtl:ml-auto" style={{ width: `${Math.max(p, 0.08) * 100}%` }} /></div>
      </div>
    </section>
  )
}
