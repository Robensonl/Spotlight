'use client'

import { useLanguage } from '@/context/LanguageContext'

interface CurrentLabels {
  skills: string
  frontend: string
  backend: string
  security: string
  tools: string
}

export function SkillsSection() {
  const { language } = useLanguage()

  const currentLabels: CurrentLabels = language === 'es' ? {
    skills: 'Habilidades Técnicas',
    frontend: 'Frontend',
    backend: 'Backend',
    security: 'Ciberseguridad',
    tools: 'Herramientas'
  } : language === 'en' ? {
    skills: 'Technical Skills',
    frontend: 'Frontend',
    backend: 'Backend',
    security: 'Cybersecurity',
    tools: 'Tools'
  } : {
    skills: 'Compétences Techniques',
    frontend: 'Frontend',
    backend: 'Backend',
    security: 'Cybersécurité',
    tools: 'Outils'
  }

  const skillCategories = [
    {
      title: currentLabels.frontend,
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3']
    },
    {
      title: currentLabels.backend,
      skills: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'JWT Auth']
    },
    {
      title: currentLabels.security,
      skills: ['OWASP Top 10', 'Penetration Testing', 'Cryptography', 'Network Security', 'Vulnerability Analysis', 'Security Best Practices']
    },
    {
      title: currentLabels.tools,
      skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman', 'Linux']
    }
  ]

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
        {currentLabels.skills}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 p-4"
          >
            <h4 className="font-bold text-zinc-900 dark:text-white mb-3">
              {category.title}
            </h4>
            <ul className="space-y-2">
              {category.skills.map((skill, i) => (
                <li
                  key={i}
                  className="text-sm text-zinc-700 dark:text-zinc-300 flex items-center gap-2"
                >
                  <span className="h-1.5 w-1.5 bg-teal-500 rounded-full"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
