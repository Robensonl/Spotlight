'use client'

import Link from 'next/link'
import { Container } from '@/components/Container'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

/* ─── Tech badge colours ─────────────────────────────────── */
const TECH_COLORS = {
  React:               'bg-cyan-400/15 text-cyan-400 ring-1 ring-inset ring-cyan-400/30',
  'Node.js':           'bg-green-400/15 text-green-400 ring-1 ring-inset ring-green-400/30',
  MongoDB:             'bg-green-500/15 text-green-500 ring-1 ring-inset ring-green-500/30',
  JWT:                 'bg-yellow-400/15 text-yellow-400 ring-1 ring-inset ring-yellow-400/30',
  Express:             'bg-zinc-400/15 text-zinc-400 ring-1 ring-inset ring-zinc-400/30',
  Vite:                'bg-violet-400/15 text-violet-400 ring-1 ring-inset ring-violet-400/30',
  'React Router':      'bg-red-400/15 text-red-400 ring-1 ring-inset ring-red-400/30',
  'Tailwind CSS':      'bg-sky-400/15 text-sky-400 ring-1 ring-inset ring-sky-400/30',
  'News API':          'bg-orange-400/15 text-orange-400 ring-1 ring-inset ring-orange-400/30',
  Jest:                'bg-rose-400/15 text-rose-400 ring-1 ring-inset ring-rose-400/30',
  Helmet:              'bg-slate-400/15 text-slate-400 ring-1 ring-inset ring-slate-400/30',
  HTML5:               'bg-orange-500/15 text-orange-500 ring-1 ring-inset ring-orange-500/30',
  CSS3:                'bg-blue-400/15 text-blue-400 ring-1 ring-inset ring-blue-400/30',
  'Google Fonts':      'bg-blue-300/15 text-blue-300 ring-1 ring-inset ring-blue-300/30',
  'Responsive Design': 'bg-teal-400/15 text-teal-400 ring-1 ring-inset ring-teal-400/30',
  Flexbox:             'bg-purple-400/15 text-purple-400 ring-1 ring-inset ring-purple-400/30',
}
const DEFAULT_TECH = 'bg-zinc-400/15 text-zinc-400 ring-1 ring-inset ring-zinc-400/30'

/* ─── Per‑project accent config ──────────────────────────── */
const PROJECT_META = [
  { catLabel: 'Full Stack',  accentBar: 'bg-gradient-to-b from-teal-400 to-cyan-500',    catBadge: 'text-teal-400 bg-teal-400/10 ring-1 ring-inset ring-teal-400/30',    demoBtn: 'bg-teal-500 hover:bg-teal-400 hover:shadow-teal-500/30' },
  { catLabel: 'Backend API', accentBar: 'bg-gradient-to-b from-violet-500 to-purple-600', catBadge: 'text-violet-400 bg-violet-400/10 ring-1 ring-inset ring-violet-400/30', demoBtn: 'bg-violet-500 hover:bg-violet-400 hover:shadow-violet-500/30' },
  { catLabel: 'Frontend',    accentBar: 'bg-gradient-to-b from-blue-400 to-blue-600',     catBadge: 'text-blue-400 bg-blue-400/10 ring-1 ring-inset ring-blue-400/30',     demoBtn: 'bg-blue-500 hover:bg-blue-400 hover:shadow-blue-500/30' },
  { catLabel: 'Web Site',    accentBar: 'bg-gradient-to-b from-amber-400 to-orange-500',  catBadge: 'text-amber-400 bg-amber-400/10 ring-1 ring-inset ring-amber-400/30',  demoBtn: 'bg-amber-500 hover:bg-amber-400 hover:shadow-amber-500/30' },
  { catLabel: 'Web Project', accentBar: 'bg-gradient-to-b from-rose-400 to-pink-500',     catBadge: 'text-rose-400 bg-rose-400/10 ring-1 ring-inset ring-rose-400/30',     demoBtn: 'bg-rose-500 hover:bg-rose-400 hover:shadow-rose-500/30' },
]

export function ProjectsList() {
  const { language } = useLanguage()
  const t = translations[language]

  const projects = [
    {
      name: 'Around the U.S. — Full Stack Application',
      description:
        language === 'es'
          ? 'Plataforma de compartir fotos con autenticación JWT, CRUD completo, y diseño responsivo. Frontend React + Vite, Backend Node.js + Express + MongoDB.'
          : language === 'en'
          ? 'Photo sharing platform with JWT authentication, complete CRUD, and responsive design. React + Vite frontend, Node.js + Express + MongoDB backend.'
          : 'Plateforme de partage de photos avec authentification JWT, CRUD complet et design réactif. Frontend React + Vite, backend Node.js + Express + MongoDB.',
      link: { href: 'https://github.com/Robensonl/web_project_api_full' },
      demo: { href: 'https://www.educben.mooo.com/' },
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express', 'Vite'],
    },
    {
      name: 'News Explorer Backend - API RESTful',
      description:
        language === 'es'
          ? 'API segura para gestionar usuarios y artículos de noticias. Incluye autenticación JWT, validaciones robustas, 65 tests automatizados, y manejo centralizado de errores.'
          : language === 'en'
          ? 'Secure API for managing users and news articles. Includes JWT authentication, robust validations, 65 automated tests, and centralized error handling.'
          : "API sécurisée pour gérer les utilisateurs et les articles d'actualités. Inclut authentification JWT, validations robustes, 65 tests automatisés et gestion centralisée des erreurs.",
      link: { href: 'https://github.com/Robensonl/news-explorer-backend' },
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Jest', 'Helmet'],
    },
    {
      name: 'News Explorer Frontend - Buscador de Noticias',
      description:
        language === 'es'
          ? 'Aplicación React para buscar y guardar artículos de noticias usando News API. Diseño responsivo con Tailwind CSS, autenticación de usuarios, y almacenamiento local.'
          : language === 'en'
          ? 'React application for searching and saving news articles using News API. Responsive design with Tailwind CSS, user authentication, and local storage.'
          : "Application React pour rechercher et enregistrer des articles d'actualités à l'aide de News API. Design réactif avec Tailwind CSS, authentification utilisateur et stockage local.",
      link: { href: 'https://github.com/Robensonl/news-explorer-frontend' },
      demo: { href: 'https://news-explorer-frontend-six.vercel.app/' },
      technologies: ['React', 'React Router', 'Tailwind CSS', 'Vite', 'News API'],
    },
    {
      name: 'Cafetería Triple Peaks - Sitio Web Responsivo',
      description:
        language === 'es'
          ? 'Sitio web para cafetería con diseño atractivo, sección de recetas con videos, formulario de reserva de mesas con validación, e información de contacto.'
          : language === 'en'
          ? 'Coffee shop website with attractive design, recipe section with videos, table reservation form with validation, and contact information.'
          : 'Site web de café avec design attrayant, section recettes avec vidéos, formulaire de réservation de table avec validation et informations de contact.',
      link: { href: 'https://github.com/Robensonl/web_project_coffeeshop' },
      demo: { href: 'https://robensonl.github.io/web_project_coffeeshop/' },
      technologies: ['HTML5', 'CSS3', 'Google Fonts', 'Responsive Design'],
    },
    {
      name: 'Biblioteca Triple Peaks - Proyecto Web',
      description:
        language === 'es'
          ? 'Página web de biblioteca con HTML5 semántico y Flexbox. Segundo proyecto del bootcamp desarrollado con principios de diseño web moderno.'
          : language === 'en'
          ? 'Library website with semantic HTML5 and Flexbox. Second bootcamp project developed with modern web design principles.'
          : 'Site web de bibliothèque avec HTML5 sémantique et Flexbox. Deuxième projet du bootcamp développé selon les principes du web design moderne.',
      link: { href: 'https://github.com/Robensonl/web_project_library_es' },
      technologies: ['HTML5', 'CSS3', 'Flexbox', 'Responsive Design'],
    },
  ]

  const demoLabel =
    language === 'es' ? 'Demo en vivo' : language === 'en' ? 'Live Demo' : 'Démo en direct'
  const projWord =
    language === 'es' ? 'proyectos' : language === 'fr' ? 'projets' : 'projects'

  return (
    <Container className="mt-16 sm:mt-32">

      {/* ── Animated header ──────────────────────────────── */}
      <header className="relative max-w-2xl">
        <div className="pointer-events-none absolute -left-8 -top-4 h-36 w-36 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="relative">
          {/* Animated ping badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-teal-400/10 px-3 py-1 ring-1 ring-inset ring-teal-400/25">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
            </span>
            <span className="text-xs font-semibold text-teal-400">
              {projects.length} {projWord}
            </span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="gradient-text">{t.projects.title}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
            {t.projects.intro}
          </p>

          <div className="mt-8 h-px w-24 bg-gradient-to-r from-teal-400 to-transparent" />
        </div>
      </header>

      {/* ── Project cards ────────────────────────────────── */}
      <div className="mt-14 space-y-5">
        {projects.map((project, idx) => {
          const meta = PROJECT_META[idx]
          return (
            <div
              key={idx}
              className="card-shine glow-teal animate-fade-in-up group relative flex overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-2xl hover:shadow-teal-500/10"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Left accent bar */}
              <div className={`w-1 shrink-0 ${meta.accentBar}`} />

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                {/* Number + category badge */}
                <div className="mb-4 flex items-start justify-between gap-4">
                  <span className="select-none text-4xl font-black tabular-nums leading-none text-zinc-800 transition-colors duration-300 group-hover:text-zinc-700">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={`mt-1 rounded-full px-2.5 py-1 text-xs font-semibold ${meta.catBadge}`}>
                    {meta.catLabel}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white transition-colors duration-200 group-hover:text-teal-400 sm:text-2xl">
                  {project.name}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${TECH_COLORS[tech] ?? DEFAULT_TECH}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Divider + action links */}
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-zinc-800 pt-5">
                  {project.demo && (
                    <Link
                      href={project.demo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${meta.demoBtn}`}
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      {demoLabel}
                    </Link>
                  )}
                  <Link
                    href={project.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:bg-zinc-700 hover:text-teal-300"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </Link>
                </div>
              </div>
            </div>
          )
        })}
      </div>

    </Container>
  )
}

