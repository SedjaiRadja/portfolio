import type { MouseEvent } from 'react'
import { useApp } from '../lib/app'
import { SOCIALS } from '../lib/data'
import { Icon, Reveal, SectionHead, type IconName } from './ui'

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  const { t } = useApp()
  return (
    <ul className={compact ? 'flex gap-2' : 'grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-5'}>
      {SOCIALS.map((social) => {
        const cls = compact
          ? 'inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent'
          : 'group flex min-h-24 items-end justify-between gap-4 border-b border-line px-4 py-5 text-sm font-semibold transition-colors duration-300 hover:bg-surface2 sm:px-5 lg:min-h-32 lg:flex-col lg:items-start lg:border-e'
        const inner = compact ? <Icon name={social.id as IconName} size={17} /> : (
          <>
            <Icon name={social.id as IconName} size={22} className="text-accent" />
            <span className="flex w-full items-end justify-between gap-3">
              <span className="font-head text-sm tracking-tight">{social.label}</span>
              {social.url && <Icon name="ext" size={15} className="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />}
            </span>
          </>
        )
        return (
          <li key={social.id} className={compact ? '' : 'lg:last:border-e-0'}>
            <a href={social.url || '#contact'} aria-label={social.label} title={social.label} {...(social.url ? { target: '_blank', rel: 'noreferrer' } : { onClick: (event: MouseEvent<HTMLAnchorElement>) => event.preventDefault() })} className={cls}>{inner}</a>
          </li>
        )
      })}
    </ul>
  )
}

export default function Contact() {
  const { t } = useApp()

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHead eyebrow={t.contact.eyebrow} title={t.contact.title} />
          <p className="mt-7 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">{t.contact.lead}</p>
        </Reveal>

        <Reveal delay={100} className="mt-12 sm:mt-16">
          <p className="mb-5 font-head text-xs font-medium uppercase tracking-[0.16em] text-muted">{t.contact.direct}</p>
          <SocialLinks />
        </Reveal>
      </div>
    </section>
  )
}
