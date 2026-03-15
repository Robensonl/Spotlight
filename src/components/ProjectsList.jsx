'use client'

import Link from 'next/link'
import { SimpleLayout } from '@/components/SimpleLayout'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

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
      link: { href: 'https://github.com/Robensonl/web_project_api_full', label: 'github.com' },
      demo: { href: 'https://www.educben.mooo.com/', label: 'educben.mooo.com' },
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT', 'Express', 'Vite']
    },
    {
      name: 'News Explorer Backend - API RESTful',
      description:
        language === 'es'
          ? 'API segura para gestionar usuarios y artículos de noticias. Incluye autenticación JWT, validaciones robustas, 65 tests automatizados, y manejo centralizado de errores.'
          : language === 'en'
          ? 'Secure API for managing users and news articles. Includes JWT authentication, robust validations, 65 automated tests, and centralized error handling.'
          : 'API sécurisée pour gérer les utilisateurs et les articles d\'actualités. Inclut authentification JWT, validations robustes, 65 tests automatisés et gestion centralisée des erreurs.',
      link: { href: 'https://github.com/Robensonl/news-explorer-backend', label: 'github.com' },
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Jest', 'Helmet']
    },
    {
      name: 'News Explorer Frontend - Buscador de Noticias',
      description:
        language === 'es'
          ? 'Aplicación React para buscar y guardar artículos de noticias usando News API. Diseño responsivo con Tailwind CSS, autenticación de usuarios, y almacenamiento local.'
          : language === 'en'
          ? 'React application for searching and saving news articles using News API. Responsive design with Tailwind CSS, user authentication, and local storage.'
          : 'Application React pour rechercher et enregistrer des articles d\'actualités à l\'aide de News API. Design réactif avec Tailwind CSS, authentification utilisateur et stockage local.',
      link: { href: 'https://github.com/Robensonl/news-explorer-frontend', label: 'github.com' },
      demo: { href: 'https://news-explorer-frontend-six.vercel.app/', label: 'vercel.app' },
      technologies: ['React', 'React Router', 'Tailwind CSS', 'Vite', 'News API']
    },
    {
      name: 'Cafetería Triple Peaks - Sitio Web Responsivo',
      description:
        language === 'es'
          ? 'Sitio web para cafetería con diseño atractivo, sección de recetas con videos, formulario de reserva de mesas con validación, e información de contacto.'
          : language === 'en'
          ? 'Coffee shop website with attractive design, recipe section with videos, table reservation form with validation, and contact information.'
          : 'Site web de café avec design attrayant, section recettes avec vidéos, formulaire de réservation de table avec validation et informations de contact.',
      link: { href: 'https://github.com/Robensonl/web_project_coffeeshop', label: 'github.com' },
      demo: { href: 'https://robensonl.github.io/web_project_coffeeshop/', label: 'github.io' },
      technologies: ['HTML5', 'CSS3', 'Google Fonts', 'Responsive Design']
    },
    {
      name: 'Biblioteca Triple Peaks - Proyecto Web',
      description:
        language === 'es'
          ? 'Página web de biblioteca con HTML5 semántico y Flexbox. Segundo proyecto del bootcamp desarrollado con principios de diseño web moderno.'
          : language === 'en'
          ? 'Library website with semantic HTML5 and Flexbox. Second bootcamp project developed with modern web design principles.'
          : 'Site web de bibliothèque avec HTML5 sémantique et Flexbox. Deuxième projet du bootcamp développé selon les principes du web design moderne.',
      link: { href: 'https://github.com/Robensonl/web_project_library_es', label: 'github.com' },
      technologies: ['HTML5', 'CSS3', 'Flexbox', 'Responsive Design']
    }
  ]

  return (
    <SimpleLayout title={t.projects.title} intro={t.projects.intro}>
      <div className="space-y-8">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="card-shine group rounded-lg border border-zinc-200 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-teal-500 hover:shadow-xl hover:shadow-teal-500/10 dark:border-zinc-700/40 dark:hover:border-teal-400 dark:hover:shadow-teal-400/10"
          >
            <h3 className="mb-2 text-xl font-semibold text-zinc-900 transition-colors duration-200 group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
              {project.name}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="rounded-full bg-teal-100 dark:bg-teal-900/30 px-3 py-1 text-xs font-medium text-teal-700 dark:text-teal-400"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {project.demo && (
                <Link
                  href={project.demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 font-medium text-sm"
                >
                  🔗 {language === 'es' ? 'Demo en vivo' : language === 'en' ? 'Live Demo' : 'Démo en direct'}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4m-4-6l6 6m0 0l-6 6m6-6H3" />
                  </svg>
                </Link>
              )}
              <Link
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-teal-500 hover:text-teal-600 dark:hover:text-teal-400 font-medium text-sm"
              >
                🐙 {project.link.label}
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4m-4-6l6 6m0 0l-6 6m6-6H3" />
                </svg>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </SimpleLayout>
  )
}
