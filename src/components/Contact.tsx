import { useState, type FormEvent } from 'react'
import { useApp } from '../lib/app'
import { SOCIALS, SUBMIT_ENDPOINT } from '../lib/data'
import { Icon, Reveal, SectionHead, type IconName } from './ui'

type F = { name: string; email: string; subject: string; message: string }
const empty: F = { name: '', email: '', subject: '', message: '' }

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  const { t } = useApp()
  return (
    <ul className={compact ? 'flex gap-2' : 'grid gap-2'}>
      {SOCIALS.map((s) => {
        const cls = compact
          ? 'inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent'
          : 'group flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3.5 text-sm font-semibold transition-colors hover:border-accent'
        const inner = compact ? <Icon name={s.id as IconName} size={17} /> : (
          <>
            <span className="flex items-center gap-3"><Icon name={s.id as IconName} className="text-accent" />{s.label}</span>
            <span className="text-xs font-normal text-muted">{s.url ? <Icon name="ext" size={14} /> : t.contact.placeholderLink}</span>
          </>
        )
        return (
          <li key={s.id}>
            <a href={s.url || '#contact'} aria-label={s.label} title={s.label} {...(s.url ? { target: '_blank', rel: 'noreferrer' } : { onClick: (e) => e.preventDefault() })} className={cls}>{inner}</a>
          </li>
        )
      })}
    </ul>
  )
}

export default function Contact() {
  const { t } = useApp()
  const [f, setF] = useState<F>(empty)
  const [touched, setTouched] = useState<Partial<Record<keyof F, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const err: Partial<Record<keyof F, string>> = {}
  if (!f.name.trim()) err.name = t.contact.eName
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) err.email = t.contact.eEmail
  if (!f.subject.trim()) err.subject = t.contact.eSubject
  if (f.message.trim().length < 10) err.message = t.contact.eMessage

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })
    if (Object.keys(err).length) return
    setStatus('loading')
    try {
      if (SUBMIT_ENDPOINT) {
        const r = await fetch(SUBMIT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) })
        if (!r.ok) throw new Error('failed')
      } else await new Promise((r) => setTimeout(r, 1200)) // prototype mode: simulated request
      setStatus('success'); setF(empty); setTouched({})
    } catch { setStatus('error') }
  }

  const labels: Record<keyof F, string> = { name: t.contact.name, email: t.contact.email, subject: t.contact.subject, message: t.contact.message }
  const field = (k: keyof F, type = 'text') => {
    const bad = touched[k] && err[k]
    const ok = touched[k] && !err[k]
    const cls = `w-full rounded-xl border bg-surface px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25 ${bad ? 'border-[#ef4444]' : ok ? 'border-[#22c55e]/70' : 'border-line'}`
    return (
      <div className={k === 'message' ? 'sm:col-span-2' : ''}>
        <label htmlFor={`f-${k}`} className="mb-2 block font-head text-xs font-medium uppercase tracking-[0.12em] text-muted">{labels[k]}</label>
        {k === 'message'
          ? <textarea id="f-message" rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} onBlur={() => setTouched({ ...touched, [k]: true })} aria-invalid={!!bad} aria-describedby={bad ? 'e-message' : undefined} className={`${cls} resize-y`} />
          : <input id={`f-${k}`} type={type} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} onBlur={() => setTouched({ ...touched, [k]: true })} aria-invalid={!!bad} aria-describedby={bad ? `e-${k}` : undefined} className={cls} autoComplete={k === 'name' ? 'name' : k === 'email' ? 'email' : 'off'} dir={k === 'email' ? 'ltr' : undefined} />}
        {bad && <p id={`e-${k}`} className="mt-1.5 text-xs text-[#ef4444]">{err[k]}</p>}
      </div>
    )
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHead eyebrow={t.contact.eyebrow} title={t.contact.title} />
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">{t.contact.lead}</p>
          <p className="mb-3 mt-10 font-head text-xs uppercase tracking-[0.16em] text-muted">{t.contact.direct}</p>
          <SocialLinks />
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-9">
            {status === 'success' ? (
              <div role="status" className="page-in flex min-h-[380px] flex-col items-start justify-center">
                <span className="mb-6 inline-flex size-14 items-center justify-center rounded-full bg-[#22c55e]/15 text-[#22c55e]"><Icon name="check" size={26} /></span>
                <h3 className="font-head text-3xl">{t.contact.success}</h3>
                <p className="mt-3 max-w-sm text-muted">{t.contact.successText}</p>
                <button onClick={() => setStatus('idle')} className="mt-8 rounded-full border border-line px-6 py-3 text-sm font-bold transition-colors hover:border-accent hover:text-accent">{t.contact.again}</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
                {field('name')}{field('email', 'email')}
                <div className="sm:col-span-2">{field('subject')}</div>
                {field('message')}
                {status === 'error' && (
                  <div role="alert" className="page-in flex items-start gap-3 rounded-xl border border-[#ef4444]/50 bg-[#ef4444]/10 p-4 text-sm sm:col-span-2">
                    <Icon name="alert" className="mt-0.5 shrink-0 text-[#ef4444]" />
                    <div><p className="font-bold">{t.contact.errorTitle}</p><p className="text-muted">{t.contact.errorText}</p></div>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                  <p className="max-w-[16rem] text-xs text-muted">{t.contact.note}</p>
                  <button type="submit" disabled={status === 'loading'} className="inline-flex min-w-44 items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-on-accent transition-transform hover:-translate-y-0.5 active:scale-[.98] disabled:opacity-70 disabled:hover:translate-y-0">
                    {status === 'loading' ? <><span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />{t.contact.sending}</> : status === 'error' ? t.contact.retry : <>{t.contact.send}<Icon name="arrow" size={16} className="rtl:-scale-x-100" /></>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
