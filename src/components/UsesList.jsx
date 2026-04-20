'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { Container } from '@/components/Container'

/* ─── Level config ──────────────────────────────────────── */
const LEVEL = {
  expert: {
    badge: 'bg-teal-400/25 text-teal-200 ring-1 ring-inset ring-teal-300/50',
    bar: 'bg-gradient-to-r from-teal-300 to-teal-400',
    barGlow: 'bar-teal-glow',
    label: { es: 'Experto', en: 'Expert', fr: 'Expert' },
  },
  advanced: {
    badge: 'bg-teal-500/20 text-teal-300 ring-1 ring-inset ring-teal-400/40',
    bar: 'bg-gradient-to-r from-teal-400 to-cyan-400',
    barGlow: 'bar-teal-glow',
    label: { es: 'Avanzado', en: 'Advanced', fr: 'Avancé' },
  },
  intermediate: {
    badge: 'bg-teal-600/20 text-teal-400 ring-1 ring-inset ring-teal-500/35',
    bar: 'bg-gradient-to-r from-teal-500 to-teal-600',
    barGlow: 'bar-teal-glow',
    label: { es: 'Intermedio', en: 'Intermediate', fr: 'Intermédiaire' },
  },
  basic: {
    badge: 'bg-zinc-700/40 text-zinc-400 ring-1 ring-inset ring-zinc-500/30',
    bar: 'bg-gradient-to-r from-zinc-500 to-zinc-600',
    barGlow: '',
    label: { es: 'Básico', en: 'Basic', fr: 'Basique' },
  },
}

/* ─── Category config ───────────────────────────────────── */
const CAT = {
  frontend: {
    icon: '✨',
    accentStrip: 'bg-gradient-to-r from-teal-500 via-teal-400 to-cyan-400',
    cornerGlow: 'bg-teal-500',
    iconRing: 'ring-teal-500/40',
    dot: 'bg-teal-400',
    footerBorder: 'border-teal-500/15',
    statBg: 'bg-gradient-to-br from-teal-600/20 to-teal-500/8 ring-1 ring-inset ring-teal-500/20',
    statText: 'text-teal-300',
    divider: 'from-teal-500/60',
    glow: 'glow-teal',
    headingText: 'text-teal-400',
    countBadge: 'bg-teal-500/20 text-teal-300 ring-1 ring-inset ring-teal-400/30',
  },
  backend: {
    icon: '⚙️',
    accentStrip: 'bg-gradient-to-r from-teal-500 via-teal-400 to-cyan-400',
    cornerGlow: 'bg-teal-500',
    iconRing: 'ring-teal-500/40',
    dot: 'bg-teal-400',
    footerBorder: 'border-teal-500/15',
    statBg: 'bg-gradient-to-br from-teal-600/20 to-teal-500/8 ring-1 ring-inset ring-teal-500/20',
    statText: 'text-teal-300',
    divider: 'from-teal-500/60',
    glow: 'glow-teal',
    headingText: 'text-teal-400',
    countBadge: 'bg-teal-500/20 text-teal-300 ring-1 ring-inset ring-teal-400/30',
  },
  security: {
    icon: '🔐',
    accentStrip: 'bg-gradient-to-r from-teal-500 via-teal-400 to-cyan-400',
    cornerGlow: 'bg-teal-500',
    iconRing: 'ring-teal-500/40',
    dot: 'bg-teal-400',
    footerBorder: 'border-teal-500/15',
    statBg: 'bg-gradient-to-br from-teal-600/20 to-teal-500/8 ring-1 ring-inset ring-teal-500/20',
    statText: 'text-teal-300',
    divider: 'from-teal-500/60',
    glow: 'glow-teal',
    headingText: 'text-teal-400',
    countBadge: 'bg-teal-500/20 text-teal-300 ring-1 ring-inset ring-teal-400/30',
  },
  tools: {
    icon: '🛠️',
    accentStrip: 'bg-gradient-to-r from-teal-500 via-teal-400 to-cyan-400',
    cornerGlow: 'bg-teal-500',
    iconRing: 'ring-teal-500/40',
    dot: 'bg-teal-400',
    footerBorder: 'border-teal-500/15',
    statBg: 'bg-gradient-to-br from-teal-600/20 to-teal-500/8 ring-1 ring-inset ring-teal-500/20',
    statText: 'text-teal-300',
    divider: 'from-teal-500/60',
    glow: 'glow-teal',
    headingText: 'text-teal-400',
    countBadge: 'bg-teal-500/20 text-teal-300 ring-1 ring-inset ring-teal-400/30',
  },
}

/* ─── Tools data ─────────────────────────────────────────── */
const ALL_TOOLS = [
  // ── Frontend ──────────────────────────────────────────────
  {
    title: 'React',
    icon: '⚛️',
    iconBg: 'bg-cyan-400/10',
    proficiency: 60,
    projects: 4,
    level: 'intermediate',
    category: 'frontend',
    docs: 'https://react.dev',
    desc: {
      es: 'Interfaces con hooks, Context API y gestión de estado eficiente. Usado en Around The U.S. y News Explorer.',
      en: 'Interfaces with hooks, Context API and efficient state management. Used in Around The U.S. and News Explorer.',
      fr: 'Interfaces avec hooks, Context API et gestion d\'état efficace. Utilisé dans Around The U.S. et News Explorer.',
    },
  },
  {
    title: 'Next.js',
    icon: '▲',
    iconBg: 'bg-zinc-200/80 dark:bg-zinc-700/50',
    proficiency: 45,
    projects: 2,
    level: 'intermediate',
    category: 'frontend',
    docs: 'https://nextjs.org/docs',
    desc: {
      es: 'Apps full-stack con App Router, Server Components, rutas de API y optimización de rendimiento.',
      en: 'Full-stack apps with App Router, Server Components, API routes and performance optimization.',
      fr: 'Apps full-stack avec App Router, Server Components, routes API et optimisation des performances.',
    },
  },
  {
    title: 'Tailwind CSS',
    icon: '🎨',
    iconBg: 'bg-sky-400/10',
    proficiency: 50,
    projects: 5,
    level: 'intermediate',
    category: 'frontend',
    docs: 'https://tailwindcss.com/docs',
    desc: {
      es: 'Diseño responsivo utility-first, modo dark/light, animaciones CSS y sistema de diseño coherente.',
      en: 'Utility-first responsive design, dark/light mode, CSS animations and coherent design system.',
      fr: 'Design responsif utility-first, mode dark/light, animations CSS et système de design cohérent.',
    },
  },
  // ── Backend ───────────────────────────────────────────────
  {
    title: 'Node.js',
    icon: '🟢',
    iconBg: 'bg-green-400/10',
    proficiency: 65,
    projects: 4,
    level: 'intermediate',
    category: 'backend',
    docs: 'https://nodejs.org/docs',
    desc: {
      es: 'Servidor asíncrono y APIs REST con gestión de módulos npm y middleware personalizado.',
      en: 'Async server and REST APIs with npm module management and custom middleware.',
      fr: 'Serveur asynchrone et APIs REST avec gestion modules npm et middleware personnalisé.',
    },
  },
  {
    title: 'Express',
    icon: '⚡',
    iconBg: 'bg-zinc-200/80 dark:bg-zinc-700/50',
    proficiency: 65,
    projects: 2,
    level: 'intermediate',
    category: 'backend',
    docs: 'https://expressjs.com',
    desc: {
      es: 'APIs RESTful con autenticación JWT, validaciones Joi/Celebrate y manejo centralizado de errores.',
      en: 'RESTful APIs with JWT auth, Joi/Celebrate validations and centralized error handling.',
      fr: 'APIs RESTful avec auth JWT, validations Joi/Celebrate et gestion centralisée des erreurs.',
    },
  },
  {
    title: 'MongoDB',
    icon: '🍃',
    iconBg: 'bg-green-400/10',
    proficiency: 70,
    projects: 3,
    level: 'intermediate',
    category: 'backend',
    docs: 'https://www.mongodb.com/docs',
    desc: {
      es: 'Modelos Mongoose, consultas de agregación, relaciones de documentos y conexión segura.',
      en: 'Mongoose models, aggregation queries, document relationships and secure connection.',
      fr: 'Modèles Mongoose, requêtes d\'agrégation, relations de documents et connexion sécurisée.',
    },
  },
  {
    title: 'PostgreSQL',
    icon: '🐘',
    iconBg: 'bg-blue-400/10',
    proficiency: 55,
    projects: 2,
    level: 'intermediate',
    category: 'backend',
    docs: 'https://www.postgresql.org/docs',
    desc: {
      es: 'Modelado relacional, JOINs complejos, índices, transacciones y procedimientos almacenados.',
      en: 'Relational modeling, complex JOINs, indexes, transactions and stored procedures.',
      fr: 'Modélisation relationnelle, JOINs complexes, index, transactions et procédures stockées.',
    },
  },
  {
    title: 'Python',
    icon: '🐍',
    iconBg: 'bg-yellow-400/10',
    proficiency: 55,
    projects: 1,
    level: 'basic',
    category: 'backend',
    docs: 'https://docs.python.org/3/',
    desc: {
      es: 'Scripting, automatización y fundamentos de desarrollo backend con Flask y manejo de datos.',
      en: 'Scripting, automation and backend development fundamentals with Flask and data handling.',
      fr: 'Scripting, automatisation et fondamentaux du développement backend avec Flask et gestion de données.',
    },
  },
  // ── Security ──────────────────────────────────────────────
  {
    title: 'OWASP Top 10',
    icon: '🔐',
    iconBg: 'bg-red-400/10',
    proficiency: 65,
    projects: 3,
    level: 'intermediate',
    category: 'security',
    docs: 'https://owasp.org/www-project-top-ten/',
    desc: {
      es: 'Los 10 riesgos críticos aplicados en cada proyecto: XSS, SQLi, IDOR, CSRF y broken auth.',
      en: 'The 10 critical risks applied in every project: XSS, SQLi, IDOR, CSRF and broken auth.',
      fr: 'Les 10 risques critiques appliqués dans chaque projet: XSS, SQLi, IDOR, CSRF et broken auth.',
    },
  },
  {
    title: 'Burp Suite',
    icon: '🛡️',
    iconBg: 'bg-orange-400/10',
    proficiency: 45,
    projects: 2,
    level: 'basic',
    category: 'security',
    docs: 'https://portswigger.net/burp/documentation',
    desc: {
      es: 'Interceptación de tráfico HTTP/S, análisis de peticiones y pruebas de penetración en aplicaciones web.',
      en: 'HTTP/S traffic interception, request analysis and penetration testing on web applications.',
      fr: 'Interception du trafic HTTP/S, analyse des requêtes et tests de pénétration d\'applications web.',
    },
  },
  {
    title: 'Snyk',
    icon: '🔍',
    iconBg: 'bg-violet-400/10',
    proficiency: 55,
    projects: 2,
    level: 'basic',
    category: 'security',
    docs: 'https://docs.snyk.io',
    desc: {
      es: 'Escaneo de dependencias npm y código para detectar y remediar vulnerabilidades CVE conocidas.',
      en: 'npm dependency and code scanning to detect and remediate known CVE vulnerabilities.',
      fr: 'Analyse des dépendances npm et du code pour détecter et remédier les vulnérabilités CVE connues.',
    },
  },
  // ── Tools ─────────────────────────────────────────────────
  {
    title: 'VS Code',
    icon: '💻',
    iconBg: 'bg-blue-400/10',
    proficiency: 85,
    projects: 10,
    level: 'advanced',
    category: 'tools',
    docs: 'https://code.visualstudio.com/docs',
    desc: {
      es: 'Editor principal con extensiones clave, atajos avanzados, depuración integrada y workspace configurado.',
      en: 'Main editor with key extensions, advanced shortcuts, integrated debugging and configured workspace.',
      fr: 'Éditeur principal avec extensions clés, raccourcis avancés, débogage intégré et workspace configuré.',
    },
  },
  {
    title: 'Git',
    icon: '📦',
    iconBg: 'bg-orange-400/10',
    proficiency: 85,
    projects: 10,
    level: 'advanced',
    category: 'tools',
    docs: 'https://git-scm.com/doc',
    desc: {
      es: 'Control de versiones con ramas, merge, rebase, stash, pull requests y flujo de trabajo GitFlow.',
      en: 'Version control with branches, merge, rebase, stash, pull requests and GitFlow workflow.',
      fr: 'Contrôle de version avec branches, merge, rebase, stash, pull requests et flux de travail GitFlow.',
    },
  },
  {
    title: 'Docker',
    icon: '🐳',
    iconBg: 'bg-sky-400/10',
    proficiency: 55,
    projects: 1,
    level: 'basic',
    category: 'tools',
    docs: 'https://docs.docker.com',
    desc: {
      es: 'Containerización de apps Node.js con docker-compose para entornos de desarrollo reproducibles.',
      en: 'Node.js app containerization with docker-compose for reproducible development environments.',
      fr: 'Conteneurisation d\'apps Node.js avec docker-compose pour des environnements reproductibles.',
    },
  },
  {
    title: 'Postman',
    icon: '📬',
    iconBg: 'bg-orange-400/10',
    proficiency: 85,
    projects: 5,
    level: 'advanced',
    category: 'tools',
    docs: 'https://learning.postman.com',
    desc: {
      es: 'Testing y documentación de APIs REST con colecciones organizadas, variables de entorno y automatización.',
      en: 'REST API testing and documentation with organized collections, environment variables and automation.',
      fr: 'Test et documentation REST API avec collections organisées, variables d\'environnement et automatisation.',
    },
  },
]

const CATEGORIES = ['frontend', 'backend', 'security', 'tools']

/* ─── Stat box ─────────────────────────────────────────── */
function StatBox({ cat, count, label }) {
  const c = CAT[cat]
  return (
    <div className={`group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl px-3 py-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl ${c.statBg}`}>
      {/* Corner glow */}
      <div className={`pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-20 blur-xl ${c.cornerGlow}`} />
      <span className="mb-2 text-3xl leading-none transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
        {c.icon}
      </span>
      <span className={`text-4xl font-black tabular-nums leading-none ${c.statText}`}>{count}</span>
      <span className={`mt-2 text-center text-xs font-semibold ${c.statText} opacity-75`}>{label}</span>
    </div>
  )
}

/* ─── Tool card ────────────────────────────────────────── */
function ToolCard({ tool, language, barIndex = 0, cardIndex = 0 }) {
  const lv = LEVEL[tool.level]
  const catCfg = CAT[tool.category]

  const projLabel =
    language === 'es'
      ? `${tool.projects} ${tool.projects === 1 ? 'proyecto' : 'proyectos'}`
      : language === 'fr'
      ? `${tool.projects} ${tool.projects === 1 ? 'projet' : 'projets'}`
      : `${tool.projects} ${tool.projects === 1 ? 'project' : 'projects'}`

  const docsLabel = language === 'es' ? 'Documentación' : language === 'fr' ? 'Documentation' : 'Docs'

  return (
    <div
      className={`card-shine ${catCfg.glow} animate-fade-in-up group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl`}
      style={{ animationDelay: `${cardIndex * 0.1}s` }}
    >
      {/* Full-width gradient top strip */}
      <div className={`h-0.5 w-full ${catCfg.accentStrip}`} />

      {/* Subtle corner ambient glow */}
      <div className={`pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-full opacity-8 blur-2xl ${catCfg.cornerGlow}`} />

      {/* Card body */}
      <div className="flex flex-1 flex-col px-5 pt-5">
        {/* Header: icon + title + badge */}
        <div className="mb-4 flex items-start gap-3">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${tool.iconBg} ${catCfg.iconRing} ring-1 ring-inset transition-all duration-300 group-hover:scale-110 group-hover:ring-2 group-hover:-translate-y-0.5`}
          >
            {tool.icon}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="truncate text-base font-bold leading-tight text-white">
                {tool.title}
              </h3>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${lv.badge}`}>
                {lv.label[language]}
              </span>
            </div>
            {/* Progress bar + percentage */}
            <div className="flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className={`animate-bar-fill h-full rounded-full ${lv.bar} ${lv.barGlow}`}
                  style={{ width: `${tool.proficiency}%`, animationDelay: `${0.5 + barIndex * 0.15}s` }}
                />
              </div>
              <span className="shrink-0 text-[10px] font-bold text-zinc-500">{tool.proficiency}%</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="flex-1 pb-5 text-sm leading-relaxed text-zinc-400">
          {tool.desc[language]}
        </p>
      </div>

      {/* Footer */}
      <div className={`flex items-center justify-between border-t ${catCfg.footerBorder} bg-zinc-900/60 px-5 py-3`}>
        <span className="flex items-center gap-2 text-xs text-zinc-500">
          <span className={`h-1.5 w-1.5 rounded-full ${catCfg.dot}`} />
          {projLabel}
        </span>
        <Link
          href={tool.docs}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-1 text-xs font-semibold ${catCfg.statText} transition-colors hover:opacity-80`}
        >
          {docsLabel}
          <svg className="h-3 w-3" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.5 9.5 9.5 2.5M9.5 2.5H5m4.5 0V7" />
          </svg>
        </Link>
      </div>
    </div>
  )
}

/* ─── Category section ─────────────────────────────────── */
function CategorySection({ cat, tools, language, title, catIndex = 0 }) {
  const c = CAT[cat]
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: `${catIndex * 0.15}s` }}>
      {/* Section heading */}
      <div className="mb-6 flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${c.statBg}`}>
          {c.icon}
        </div>
        <h2 className={`text-2xl font-bold ${c.headingText}`}>{title}</h2>
        <span className={`ml-auto rounded-full px-3 py-1 text-xs font-bold ${c.countBadge}`}>
          {tools.length}
        </span>
      </div>
      <div className={`mb-8 h-px bg-gradient-to-r ${c.divider} to-transparent`} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {tools.map((tool, i) => (
          <ToolCard
            key={tool.title}
            tool={tool}
            language={language}
            barIndex={i}
            cardIndex={catIndex * 4 + i}
          />
        ))}
      </div>
    </section>
  )
}

/* ─── Main export ───────────────────────────────────────── */
export function UsesList() {
  const { language } = useLanguage()
  const t = translations[language]
  const cats = t.uses.categories

  const byCategory = {}
  CATEGORIES.forEach((cat) => {
    byCategory[cat] = ALL_TOOLS.filter((tool) => tool.category === cat)
  })

  return (
    <Container className="mt-16 sm:mt-32">

      {/* ── Animated header ──────────────────────────────── */}
      <header className="relative max-w-2xl">
        <div className="pointer-events-none absolute -left-8 -top-4 h-40 w-40 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="relative">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="uses-title-cycle">{t.uses.title}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
            {t.uses.intro}
          </p>
          <div className="mt-8 h-px w-24 bg-gradient-to-r from-teal-400 to-transparent" />
        </div>
      </header>

      {/* ── Stats overview ────────────────────────────────── */}
      <div className="mt-14 mb-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {CATEGORIES.map((cat) => (
          <StatBox key={cat} cat={cat} count={byCategory[cat].length} label={cats[cat]} />
        ))}
      </div>

      {/* ── Category sections ─────────────────────────────── */}
      <div className="space-y-16">
        {CATEGORIES.map((cat, i) => (
          <CategorySection
            key={cat}
            cat={cat}
            tools={byCategory[cat]}
            language={language}
            title={cats[cat]}
            catIndex={i}
          />
        ))}
      </div>

    </Container>
  )
}

