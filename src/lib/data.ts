export const SOCIALS = [
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/rajae-chaimae-sedjai-1ba8223a3",
  },
  { id: "github", label: "GitHub", url: "https://github.com/SedjaiRadja" },
  { id: "mail", label: "Email", url: "mailto:sedjairadja@gmail.com" },
  { id: "telegram", label: "Telegram", url: "https://t.me/radja_src" },
  { id: "whatsapp", label: "WhatsApp", url: "https://wa.me/sedjairadja" },
] as const;

export const TAGLINE = "Building digital experiences, from idea to reality.";

export const TECH: Record<string, { slug?: string; mono?: boolean }> = {
  HTML: { slug: "html5" },
  CSS: { slug: "css" },
  JavaScript: { slug: "javascript" },
  TypeScript: { slug: "typescript" },
  React: { slug: "react" },
  "Next.js": { slug: "nextdotjs", mono: true },
  "Tailwind CSS": { slug: "tailwindcss" },
  "Node.js": { slug: "nodedotjs" },
  "Express.js": { slug: "express", mono: true },
  "REST APIs": {},
  MongoDB: { slug: "mongodb" },
  PostgreSQL: { slug: "postgresql" },
  MySQL: { slug: "mysql" },
  Git: { slug: "git" },
  GitHub: { slug: "github", mono: true },
  "VS Code": { slug: "visualstudiocode", mono: true },
  Vercel: { slug: "vercel", mono: true },
  Render: { slug: "render", mono: true },
  Netlify: { slug: "netlify" },
  Postman: { slug: "postman" },
  Python: { slug: "python" },
  C: { slug: "c" },
};

export const SKILLS: {
  key: "frontend" | "backend" | "databases" | "tools" | "additional";
  items: { n: string; tag?: boolean }[];
}[] = [
  {
    key: "frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ].map((n) => ({ n })),
  },
  {
    key: "backend",
    items: ["Node.js", "Express.js", "REST APIs"].map((n) => ({ n })),
  },
  {
    key: "databases",
    items: ["MongoDB", "PostgreSQL", "MySQL"].map((n) => ({ n })),
  },
  {
    key: "tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Render",
      "Netlify",
      "Postman",
    ].map((n) => ({ n })),
  },
  { key: "additional", items: [{ n: "Python" }, { n: "C" }] },
];

export type MockKind = "store" | "admin" | "menu" | "estate";
export type Shot = {
  kind: MockKind;
  v: number;
  group?: "storefront" | "admin";
  img?: string;
};
export type Project = {
  id: "allure" | "menu" | "velora";
  name: string;
  stack: string[];
  live: string;
  github: string;
  repos?: { frontend: string; dashboard: string; backend: string };
  hero: Shot;
  shots: Shot[];
};

export const PROJECTS: Project[] = [
  {
    id: "allure",
    name: "Allure",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Lucide React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "HTTP-only Cookies",
      "bcrypt",
      "Role-Based Authorization",
      "Cloudinary",
    ],
    live: "https://shop-allure.vercel.app",
    github: "https://github.com/SedjaiRadja/ecomerce-frontend",
    repos: {
      frontend: "https://github.com/SedjaiRadja/ecomerce-frontend",
      dashboard: "https://github.com/SedjaiRadja/ecomerce-dashboard",
      backend: "https://github.com/SedjaiRadja/ecomerce-backend",
    },
    hero: { kind: "store", v: 0, img: "/images/projects/allure.png" },
    shots: [
      {
        kind: "store",
        v: 0,
        group: "storefront",
        img: "/images/projects/allure.png",
      },
      {
        kind: "store",
        v: 0,
        group: "storefront",
        img: "/images/projects/allure2.png",
      },
      {
        kind: "store",
        v: 0,
        group: "storefront",
        img: "/images/projects/allure3.png",
      },
      {
        kind: "store",
        v: 0,
        group: "storefront",
        img: "/images/projects/allure4.png",
      },
      {
        kind: "store",
        v: 0,
        group: "storefront",
        img: "/images/projects/allure5.png",
      },
      {
        kind: "store",
        v: 0,
        group: "storefront",
        img: "/images/projects/allure6.png",
      },
      {
        kind: "store",
        v: 0,
        group: "storefront",
        img: "/images/projects/allure7.png",
      },
      {
        kind: "store",
        v: 0,
        group: "storefront",
        img: "/images/projects/allure8.png",
      },
      {
        kind: "admin",
        v: 0,
        group: "admin",
        img: "/images/projects/dashboard.png",
      },
    ],
  },
  {
    id: "menu",
    name: "Safran",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
      "Lenis",
      "Swiper",
      "Lucide React",
      "Vercel",
    ],
    live: "https://maisonsafran.vercel.app",
    github: "https://github.com/SedjaiRadja/restaurent-menu-digital",
    hero: { kind: "menu", v: 0, img: "/images/projects/safran.png" },
    shots: [
      { kind: "menu", v: 0, img: "/images/projects/safran.png" },
      { kind: "menu", v: 0, img: "/images/projects/safran2.png" },
      { kind: "menu", v: 0, img: "/images/projects/safran3.png" },
      { kind: "menu", v: 0, img: "/images/projects/safran4.png" },
      { kind: "menu", v: 0, img: "/images/projects/safran5.png" },
      { kind: "menu", v: 0, img: "/images/projects/safran6.png" },
    ],
  },
  {
    id: "velora",
    name: "Velora",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Framer Motion",
      "GSAP",
      "Swiper",
      "Lucide React",
      "Radix UI",
      "Vercel",
    ],
    live: "https://velora-prom.vercel.app",
    github: "https://github.com/SedjaiRadja/siteweb-immobili-re",
    hero: { kind: "estate", v: 0, img: "/images/projects/velora.png" },
    shots: [
      { kind: "estate", v: 0, img: "/images/projects/velora.png" },
      { kind: "estate", v: 0, img: "/images/projects/velora2.png" },
      { kind: "estate", v: 0, img: "/images/projects/velora3.png" },
      { kind: "estate", v: 0, img: "/images/projects/velora4.png" },
      { kind: "estate", v: 0, img: "/images/projects/velora5.png" },
    ],
  },
];
