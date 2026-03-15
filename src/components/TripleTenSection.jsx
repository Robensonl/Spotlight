'use client'

import { useLanguage } from '@/context/LanguageContext'

const t = {
  es: {
    title: 'TripleTen - Programa Web Developer',
    period: 'Marzo 2025 – Febrero 2026',
    certId: 'Certificado ID: 202601WDEN0002187',
    skillsTitle: 'Skills dominados',
    curriculum: 'Plan de estudios',
    weeks: 'semanas',
    hours: 'horas',
    finalProject: 'Proyecto final',
    courses: [
      { name: 'Introducción a HTML y CSS', weeks: 2, hours: 40 },
      { name: 'Diseño de página y semántica', weeks: 2, hours: 40 },
      { name: 'Flujo de trabajo de Desarrollo', weeks: 2, hours: 40 },
      { name: 'HTML y CSS avanzados', weeks: 2, hours: 40 },
      { name: 'Diseño web adaptativo', weeks: 2, hours: 40 },
      { name: 'Trabajar con diseños', weeks: 2, hours: 40 },
      { name: 'JavaScript básico y trabajar con el DOM', weeks: 2, hours: 40 },
      { name: 'Lógica y métodos de programación en JavaScript', weeks: 2, hours: 40 },
      { name: 'Manejo de objetos y eventos en JavaScript', weeks: 3, hours: 60 },
      { name: 'Introducción a la programación orientada a objetos', weeks: 2, hours: 40 },
      { name: 'POO avanzada y construcción de proyectos con Webpack', weeks: 2, hours: 40 },
      { name: 'JavaScript asíncrono y trabajar con APIs', weeks: 2, hours: 40 },
      { name: 'Introducción a React.js', weeks: 2, hours: 40 },
      { name: 'React Routing y State Management', weeks: 2, hours: 40 },
      { name: 'Introducción al back-end: Node.js y Express.js', weeks: 2, hours: 40 },
      { name: 'Conexión a bases de datos con REST API', weeks: 2, hours: 40 },
      { name: 'Autenticación y autorización del front-end', weeks: 2, hours: 40 },
      { name: 'Autenticación del back-end', weeks: 2, hours: 40 },
      { name: 'Proyecto final', weeks: 4, hours: 120 },
    ],
  },
  en: {
    title: 'TripleTen - Web Developer Program',
    period: 'March 2025 – February 2026',
    certId: 'Certificate ID: 202601WDEN0002187',
    skillsTitle: 'Skills mastered',
    curriculum: 'Curriculum',
    weeks: 'weeks',
    hours: 'hours',
    finalProject: 'Final Project',
    courses: [
      { name: 'Introduction to HTML and CSS', weeks: 2, hours: 40 },
      { name: 'Page Design and Semantics', weeks: 2, hours: 40 },
      { name: 'Development Workflow', weeks: 2, hours: 40 },
      { name: 'Advanced HTML and CSS', weeks: 2, hours: 40 },
      { name: 'Adaptive Web Design', weeks: 2, hours: 40 },
      { name: 'Working with Designs', weeks: 2, hours: 40 },
      { name: 'Basic JavaScript and Working with the DOM', weeks: 2, hours: 40 },
      { name: 'Programming Logic and Methods in JavaScript', weeks: 2, hours: 40 },
      { name: 'Handling Objects and Events in JavaScript', weeks: 3, hours: 60 },
      { name: 'Introduction to Object-Oriented Programming', weeks: 2, hours: 40 },
      { name: 'Advanced OOP and Project Building with Webpack', weeks: 2, hours: 40 },
      { name: 'Asynchronous JavaScript and Working with APIs', weeks: 2, hours: 40 },
      { name: 'Introduction to React.js', weeks: 2, hours: 40 },
      { name: 'React Routing and State Management', weeks: 2, hours: 40 },
      { name: 'Introduction to Back-end: Node.js and Express.js', weeks: 2, hours: 40 },
      { name: 'Connecting to Databases with REST API', weeks: 2, hours: 40 },
      { name: 'Front-end Authentication and Authorization', weeks: 2, hours: 40 },
      { name: 'Back-end Authentication', weeks: 2, hours: 40 },
      { name: 'Final Project', weeks: 4, hours: 120 },
    ],
  },
  fr: {
    title: 'TripleTen - Programme Web Developer',
    period: 'Mars 2025 – Février 2026',
    certId: 'Certificat ID : 202601WDEN0002187',
    skillsTitle: 'Compétences maîtrisées',
    curriculum: 'Programme d\'études',
    weeks: 'semaines',
    hours: 'heures',
    finalProject: 'Projet final',
    courses: [
      { name: 'Introduction à HTML et CSS', weeks: 2, hours: 40 },
      { name: 'Design de page et sémantique', weeks: 2, hours: 40 },
      { name: 'Flux de travail de développement', weeks: 2, hours: 40 },
      { name: 'HTML et CSS avancés', weeks: 2, hours: 40 },
      { name: 'Design web adaptatif', weeks: 2, hours: 40 },
      { name: 'Travailler avec des designs', weeks: 2, hours: 40 },
      { name: 'JavaScript de base et travail avec le DOM', weeks: 2, hours: 40 },
      { name: 'Logique et méthodes de programmation en JavaScript', weeks: 2, hours: 40 },
      { name: 'Gestion des objets et événements en JavaScript', weeks: 3, hours: 60 },
      { name: 'Introduction à la programmation orientée objet', weeks: 2, hours: 40 },
      { name: 'POO avancée et construction de projets avec Webpack', weeks: 2, hours: 40 },
      { name: 'JavaScript asynchrone et travail avec les APIs', weeks: 2, hours: 40 },
      { name: 'Introduction à React.js', weeks: 2, hours: 40 },
      { name: 'React Routing et State Management', weeks: 2, hours: 40 },
      { name: 'Introduction au back-end : Node.js et Express.js', weeks: 2, hours: 40 },
      { name: 'Connexion aux bases de données avec REST API', weeks: 2, hours: 40 },
      { name: 'Authentification et autorisation du front-end', weeks: 2, hours: 40 },
      { name: 'Authentification du back-end', weeks: 2, hours: 40 },
      { name: 'Projet final', weeks: 4, hours: 120 },
    ],
  },
}

const skills = [
  'HTML', 'CSS', 'DOM', 'GitHub', 'Figma', 'Vite',
  'React', 'JSON', 'REST API', 'Node.js', 'MongoDB',
  'Express.js', 'Jest', "Google Cloud"
]

export function TripleTenSection() {
  const { language } = useLanguage()
  const tr = t[language]
  const totalWeeks = tr.courses.reduce((sum, c) => sum + c.weeks, 0)
  const totalHours = tr.courses.reduce((sum, c) => sum + c.hours, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
          {tr.title}
        </h3>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {tr.period} · {totalWeeks} {tr.weeks}, {totalHours} {tr.hours}
        </p>
        <p className="text-xs text-zinc-400 dark:text-zinc-500">
          {tr.certId}
        </p>
      </div>

      {/* Skills mastered */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          {tr.skillsTitle}
        </h4>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-900/30 dark:text-teal-400"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Curriculum */}
      <div>
        <h4 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          {tr.curriculum}
        </h4>
        <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
          {tr.courses.map((course, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between px-4 py-3 transition-colors duration-200 hover:bg-teal-50 dark:hover:bg-teal-900/20 ${
                idx % 2 === 0
                  ? 'bg-white dark:bg-zinc-900'
                  : 'bg-zinc-50 dark:bg-zinc-800/50'
              } ${
                idx === tr.courses.length - 1
                  ? 'border-t-2 border-teal-500 font-semibold'
                  : ''
              }`}
            >
              <span className="text-sm text-zinc-800 dark:text-zinc-200">
                {course.name}
              </span>
              <span className="ml-4 shrink-0 text-xs text-zinc-500 dark:text-zinc-400">
                {course.weeks} {tr.weeks}, {course.hours} {tr.hours}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
