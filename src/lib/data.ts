// ─── Editable placeholders ────────────────────────────────────────────────
// Leave a URL empty ('') to show a "link to be added" placeholder in the UI.
export const SOCIALS = [
  { id: 'linkedin', label: 'LinkedIn', url: '' },
  { id: 'github', label: 'GitHub', url: '' },
  { id: 'mail', label: 'Email', url: '' },
  { id: 'telegram', label: 'Telegram', url: '' },
  { id: 'whatsapp', label: 'WhatsApp', url: '' },
] as const

export const TAGLINE = '[TAGLINE TO BE ADDED LATER]'
export const SUBMIT_ENDPOINT = '' // e.g. a Formspree / backend URL. Empty = prototype mode.

// Technology -> logo (simple-icons slug). `mono` logos are tinted to the theme.
export const TECH: Record<string, { slug?: string; mono?: boolean }> = {
  HTML: { slug: 'html5' },
  CSS: { slug: 'css' },
  JavaScript: { slug: 'javascript' },
  React: { slug: 'react' },
  'Next.js': { slug: 'nextdotjs', mono: true },
  'Tailwind CSS': { slug: 'tailwindcss' },
  'Node.js': { slug: 'nodedotjs' },
  'Express.js': { slug: 'express', mono: true },
  'REST APIs': {},
  MongoDB: { slug: 'mongodb' },
  PostgreSQL: { slug: 'postgresql' },
  MySQL: { slug: 'mysql' },
  Git: { slug: 'git' },
  GitHub: { slug: 'github', mono: true },
  Vercel: { slug: 'vercel', mono: true },
  Render: { slug: 'render', mono: true },
  Netlify: { slug: 'netlify' },
  Python: { slug: 'python' },
  C: { slug: 'c' },
}

export const SKILLS: { key: 'frontend' | 'backend' | 'databases' | 'tools' | 'additional'; items: { n: string; tag?: boolean }[] }[] = [
  { key: 'frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'].map((n) => ({ n })) },
  { key: 'backend', items: ['Node.js', 'Express.js', 'REST APIs'].map((n) => ({ n })) },
  { key: 'databases', items: ['MongoDB', 'PostgreSQL'].map((n) => ({ n })) },
  { key: 'tools', items: ['Git', 'GitHub', 'Vercel', 'Render', 'Netlify'].map((n) => ({ n })) },
  { key: 'additional', items: [{ n: 'Python' }, { n: 'C' }, { n: 'MySQL', tag: true }] },
]

export type MockKind = 'store' | 'admin' | 'menu' | 'estate'
export type Shot = { kind: MockKind; v: number; group?: 'storefront' | 'admin'; img?: string }
export type Project = {
  id: 'allure' | 'menu' | 'velora'
  name: string
  stack: string[]
  live: string
  github: string
  hero: Shot
  shots: Shot[]
}

export const PROJECTS: Project[] = [
  {
    id: 'allure', name: 'Allure', stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    live: '', github: '', hero: { kind: 'store', v: 0 },
    shots: [
      { kind: 'store', v: 0, group: 'storefront' }, { kind: 'store', v: 1, group: 'storefront' }, { kind: 'store', v: 2, group: 'storefront' },
      { kind: 'admin', v: 0, group: 'admin' }, { kind: 'admin', v: 1, group: 'admin' }, { kind: 'admin', v: 2, group: 'admin' },
    ],
  },
  {
    id: 'menu', name: 'Digital Menu', stack: ['React', 'Tailwind CSS', 'Vercel'],
    live: '', github: '', hero: { kind: 'menu', v: 0 }, shots: [{ kind: 'menu', v: 0 }, { kind: 'menu', v: 1 }],
  },
  {
    id: 'velora', name: 'Velora', stack: ['Next.js', 'Tailwind CSS', 'Netlify'],
    live: '', github: '', hero: { kind: 'estate', v: 0 }, shots: [{ kind: 'estate', v: 0 }, { kind: 'estate', v: 1 }, { kind: 'estate', v: 2 }],
  },
]
