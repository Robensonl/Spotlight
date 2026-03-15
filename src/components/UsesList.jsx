'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { SimpleLayout } from '@/components/SimpleLayout'

/* ─── Level config ──────────────────────────────────────── */
const LEVEL = {
  expert: {
    badge: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
    bar: 'bg-gradient-to-r from-teal-400 to-teal-500',
    label: { es: 'Experto', en: 'Expert', fr: 'Expert' },
  },
  advanced: {
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    bar: 'bg-gradient-to-r from-blue-400 to-blue-500',
    label: { es: 'Avanzado', en: 'Advanced', fr: 'Avancé' },
  },
  intermediate: {
    badge: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
    bar: 'bg-gradient-to-r from-violet-400 to-violet-500',
    label: { es: 'Intermedio', en: 'Intermediate', fr: 'Intermédiaire' },
  },
  basic: {
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    bar: 'bg-gradient-to-r from-amber-400 to-amber-500',
    label: { es: 'Básico', en: 'Basic', fr: 'Basique' },
  },
}

/* ─── Category config ───────────────────────────────────── */
const CAT = {
  frontend: {
    icon: '✨',
    accentBar: 'bg-blue-500',
    statBg: 'bg-blue-500/10 dark:bg-blue-500/15',
    statText: 'text-blue-700 dark:text-blue-300',
    divider: 'from-blue-500/50',
  },
  backend: {
    icon: '⚙️',
    accentBar: 'bg-violet-500',
    statBg: 'bg-violet-500/10 dark:bg-violet-500/15',
    statText: 'text-violet-700 dark:text-violet-300',
    divider: 'from-violet-500/50',
  },
  security: {
    icon: '🔒',
    accentBar: 'bg-red-500',
    statBg: 'bg-red-500/10 dark:bg-red-500/15',
    statText: 'text-red-700 dark:text-red-300',
    divider: 'from-red-500/50',
  },
  tools: {
    icon: '🛠️',
    accentBar: 'bg-emerald-500',
    statBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    statText: 'text-emerald-700 dark:text-emerald-300',
    divider: 'from-emerald-500/50',
  },
}

/* ─── Tools data ─────────────────────────────────────────── */
const ALL_TOOLS = [
  // ── Frontend ──────────────────────────────────────────────
  {
    title: 'React',
    icon: '⚛️',
    iconBg: 'bg-cyan-400/10',
    proficiency: 82,
    projects: 4,
    level: 'advanced',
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
    proficiency: 78,
    projects: 2,
    level: 'advanced',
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
    proficiency: 88,
    projects: 5,
    level: 'expert',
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
    proficiency: 75,
    projects: 4,
    level: 'advanced',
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
    proficiency: 78,
    projects: 4,
    level: 'advanced',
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
    proficiency: 60,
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
  // ── Security ──────────────────────────────────────────────
  {
    title: 'OWASP Top 10',
    icon: '🔐',
    iconBg: 'bg-red-400/10',
    proficiency: 80,
    projects: 3,
    level: 'advanced',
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
    proficiency: 62,
    projects: 2,
    level: 'intermediate',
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
    proficiency: 65,
    projects: 2,
    level: 'intermediate',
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
    proficiency: 95,
    projects: 10,
    level: 'expert',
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
    <div className={`flex flex-col items-center justify-center rounded-xl px-3 py-5 ${c.statBg}`}>
      <span className="mb-1 text-2xl leading-none">{c.icon}</span>
      <span className={`mt-1 text-3xl font-bold tabular-nums leading-none ${c.statText}`}>{count}</span>
      <span className={`mt-1.5 text-center text-xs font-medium ${c.statText} opacity-80`}>{label}</span>
    </div>
  )
}

/* ─── Tool card ────────────────────────────────────────── */
function ToolCard({ tool, language }) {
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
    <div className="card-shine group relative flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl dark:border-zinc-700/60 dark:bg-zinc-900">
      {/* Left colored accent bar */}
      <div className={`absolute inset-y-0 left-0 w-1 ${catCfg.accentBar}`} />

      {/* Card body */}
      <div className="flex flex-1 flex-col pl-6 pr-5 pt-5">
        {/* Header row: icon + title + level badge */}
        <div className="mb-3 flex items-start gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${tool.iconBg} transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110`}
          >
            {tool.icon}
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="truncate text-base font-semibold leading-tight text-zinc-900 dark:text-white">
                {tool.title}
              </h3>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${lv.badge}`}>
                {lv.label[language]}
              </span>
            </div>
            {/* Proficiency bar */}
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-700/60">
              <div
                className={`h-full rounded-full ${lv.bar}`}
                style={{ width: `${tool.proficiency}%` }}
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="flex-1 pb-5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {tool.desc[language]}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-zinc-100 pl-6 pr-5 py-3 dark:border-zinc-700/40">
        <span className="flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 16 16">
            <rect x="1" y="1" width="6" height="6" rx="1" />
            <rect x="9" y="1" width="6" height="6" rx="1" />
            <rect x="1" y="9" width="6" height="6" rx="1" />
            <rect x="9" y="9" width="6" height="6" rx="1" />
          </svg>
          {projLabel}
        </span>
        <Link
          href={tool.docs}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs font-medium text-teal-600 transition-colors hover:text-teal-500 dark:text-teal-400 dark:hover:text-teal-300"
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
function CategorySection({ cat, tools, language, title }) {
  const c = CAT[cat]
  return (
    <section>
      <div className="mb-5 flex items-center gap-3">
        <span className="text-2xl leading-none">{c.icon}</span>
        <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">{title}</h2>
        <span className={`ml-auto rounded-full px-2.5 py-1 text-xs font-bold ${c.statBg} ${c.statText}`}>
          {tools.length}
        </span>
      </div>
      <div className={`mb-6 h-px bg-gradient-to-r ${c.divider} to-transparent`} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tools.map((tool) => (
          <ToolCard key={tool.title} tool={tool} language={language} />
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
    <SimpleLayout title={t.uses.title} intro={t.uses.intro}>
      {/* Stats overview */}
      <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {CATEGORIES.map((cat) => (
          <StatBox key={cat} cat={cat} count={byCategory[cat].length} label={cats[cat]} />
        ))}
      </div>

      {/* Category sections */}
      <div className="space-y-16">
        {CATEGORIES.map((cat) => (
          <CategorySection
            key={cat}
            cat={cat}
            tools={byCategory[cat]}
            language={language}
            title={cats[cat]}
          />
        ))}
      </div>
    </SimpleLayout>
  )
}


const toolsData = {
  frontend: [
    {
      title: 'React',
      description: 'JavaScript library for building user interfaces with component-based architecture.',
      icon: '⚛️',
      category: 'frontend',
    },
    {
      title: 'Next.js',
      description: 'Full-stack framework for building fast, scalable web applications with React.',
      icon: '▲',
      category: 'frontend',
    },
    {
      title: 'Tailwind CSS',
      description: 'Utility-first CSS framework for rapid UI development and responsive design.',
      icon: '🎨',
      category: 'frontend',
    },
  ],
  backend: [
    {
      title: 'Node.js',
      description: 'JavaScript runtime for building fast and scalable server-side applications.',
      icon: '🟢',
      category: 'backend',
    },
    {
      title: 'Express',
      description: 'Minimalist web framework for Node.js for building simple, elegant APIs.',
      icon: '⚡',
      category: 'backend',
    },
    {
      title: 'MongoDB',
      description: 'NoSQL database for flexible and scalable data storage solutions.',
      icon: '🍃',
      category: 'backend',
    },
    {
      title: 'PostgreSQL',
      description: 'Powerful open-source relational database for structured data management.',
      icon: '🐘',
      category: 'backend',
    },
  ],
  security: [
    {
      title: 'OWASP',
      description: 'Open Web Application Security Project resources for learning web vulnerabilities.',
      icon: '🔐',
      category: 'security',
    },
    {
      title: 'Burp Suite',
      description: 'Professional web security testing platform for identifying vulnerabilities.',
      icon: '🛡️',
      category: 'security',
    },
    {
      title: 'Snyk',
      description: 'Developer-first security tool for scanning and fixing code vulnerabilities.',
      icon: '🔍',
      category: 'security',
    },
  ],
  tools: [
    {
      title: 'VS Code',
      description: 'Code editor with excellent TypeScript support and rich extension ecosystem.',
      icon: '💻',
      category: 'tools',
    },
    {
      title: 'Git',
      description: 'Version control system for tracking changes and team collaboration.',
      icon: '📦',
      category: 'tools',
    },
    {
      title: 'Docker',
      description: 'Containerization platform for building, shipping, and running applications.',
      icon: '🐳',
      category: 'tools',
    },
    {
      title: 'Postman',
      description: 'API testing and documentation tool for developing and testing APIs.',
      icon: '📬',
      category: 'tools',
    },
  ],
}


