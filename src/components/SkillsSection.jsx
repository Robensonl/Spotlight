'use client'

import { useLanguage } from '@/context/LanguageContext'

export function SkillsSection() {
  const { language } = useLanguage()

  const currentLabels = language === 'es' ? {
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
      skills: ['React', 'Next.js',"JavaScript", 'HTML5', 'CSS3']
    },
    {
      title: currentLabels.backend,
      skills: ['Node.js', 'Express.js', "Python", 'MongoDB', 'PostgreSQL', 'REST APIs', 'JWT Auth']
    },
    {
      title: currentLabels.security,
      skills: ['OWASP Top 10', 'Penetration Testing', 'Cryptography', 'Network Security', 'Vulnerability Analysis', 'Security Best Practices']
    },
    {
      title: currentLabels.tools,
      skills: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman', 'Linux', "Google Cloud"]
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
            className="group rounded-lg border border-zinc-200 p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-teal-400 hover:shadow-md hover:shadow-teal-500/10 dark:border-zinc-700 dark:hover:border-teal-500 dark:hover:shadow-teal-400/10"
          >
            <h4 className="font-bold text-zinc-900 dark:text-white mb-3">
              {category.title}
            </h4>
            <ul className="space-y-2">
              {category.skills.map((skill, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 text-sm text-zinc-700 transition-colors duration-200 hover:text-teal-600 dark:text-zinc-300 dark:hover:text-teal-400"
                >
                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-500 transition-transform duration-200 group-hover:scale-125"></span>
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
