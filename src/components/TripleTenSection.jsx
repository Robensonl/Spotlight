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
  ht: {
    title: 'TripleTen - Pwogram Software Engineering',
    period: 'Novanm 2024 – Fevriye 2026',
    status: 'Fini',
    description: 'Pwogram entansif nan devlopman web full-stack, ak pwojè pratik ak teknoloji modèn endistri a itilize.',
    skillsTitle: 'Konpetans teknik',
  },
}

const hardSkills = [
  'JavaScript',
  'Git',
  'React',
  'Node.js and Express.js',
  'MongoDB',
  'Chrome DevTools',
  'GitHub',
  'Bash',
  'Google Cloud',
  'Jest',
  'REST API',
  'GitHub Copilot',
  'HTML',
  'CSS3',
  'RAG',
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
          <h3 className="text-2xl font-bold text-[#F8FAFC]">
            {t.title}
          </h3>
          <p className="text-base text-[#94A3B8]">
            {t.period}
          </p>
        </div>
        <span className="inline-flex items-center self-start rounded-full border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-sm font-medium text-[#F8FAFC]">
          ✓ {t.status}
        </span>
      </div>

      <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
        {t.description}
      </p>

      <div className="mt-6">
        <h4 className="mb-4 text-base font-semibold text-[#F8FAFC]">
          {t.skillsTitle}
        </h4>
        <div className="flex flex-wrap gap-2">
          {hardSkills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center rounded-lg border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-sm font-medium text-[#F8FAFC] transition-colors duration-200 hover:border-[#06B6D4]/50"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      </div>
    </div>
  )
}
