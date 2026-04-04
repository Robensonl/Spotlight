'use client'

import { useLanguage } from '@/context/LanguageContext'

const content = {
  es: {
    title: 'TripleTen - Software Engineering Program',
    period: 'Noviembre 2024 – Febrero 2026',
    status: 'Completado',
    description: 'Bootcamp intensivo de desarrollo web full-stack con enfoque en proyectos prácticos y tecnologías modernas de la industria.',
    skillsTitle: 'Hard Skills',
  },
  en: {
    title: 'TripleTen - Software Engineering Program',
    period: 'November 2024 – February 2026',
    status: 'Completed',
    description: 'Intensive full-stack web development bootcamp with focus on practical projects and modern industry technologies.',
    skillsTitle: 'Hard Skills',
  },
  fr: {
    title: 'TripleTen - Programme Software Engineering',
    period: 'Novembre 2024 – Février 2026',
    status: 'Terminé',
    description: 'Bootcamp intensif de développement web full-stack axé sur des projets pratiques et les technologies modernes de l\'industrie.',
    skillsTitle: 'Hard Skills',
  },
}

const hardSkills = [
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js and Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Chrome DevTools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg' },
  { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'Bash', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg' },
  { name: 'Google Cloud', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
  { name: 'Jest', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg' },
  { name: 'REST API', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
  { name: 'GitHub Copilot', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'RAG', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
]

export function TripleTenSection() {
  const { language } = useLanguage()
  const t = content[language] || content.es

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/50 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 dark:border-zinc-700/50 dark:bg-zinc-900/50 dark:hover:shadow-teal-400/10">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-cyan-500" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/5 via-transparent to-teal-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
            {t.title}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {t.period}
          </p>
        </div>
        <span className="inline-flex items-center self-start rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-1.5 text-sm font-bold text-white shadow-md shadow-teal-500/20">
          ✓ {t.status}
        </span>
      </div>

      <p className="mt-5 leading-relaxed text-zinc-600 dark:text-zinc-300">
        {t.description}
      </p>

      <div className="mt-6">
        <h4 className="mb-4 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          {t.skillsTitle}
        </h4>
        <div className="flex flex-wrap gap-2">
          {hardSkills.map((skill) => (
            <span
              key={skill.name}
              className="group/skill inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-white/60 px-3 py-1.5 text-sm font-medium text-zinc-700 shadow-sm transition-all duration-200 hover:border-teal-500/40 hover:bg-teal-50/60 hover:text-teal-700 hover:shadow-md dark:border-zinc-700/50 dark:bg-zinc-800/60 dark:text-zinc-300 dark:hover:border-teal-400/40 dark:hover:bg-teal-900/20 dark:hover:text-teal-300"
            >
              <img 
                src={skill.icon} 
                alt={skill.name} 
                className="h-4 w-4 transition-transform duration-200 group-hover/skill:scale-110"
              />
              {skill.name}
            </span>
          ))}
        </div>
      </div>
      </div>
    </div>
  )
}
