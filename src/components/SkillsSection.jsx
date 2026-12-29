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
      <h3 className="text-2xl font-bold text-[#F8FAFC]">
        {currentLabels.skills}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className="group rounded-lg border border-[#1E293B] bg-[#131922] p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#06B6D4]/50"
          >
            <h4 className="mb-3 font-bold text-[#F8FAFC]">
              {category.title}
            </h4>
            <ul className="space-y-2">
              {category.skills.map((skill, i) => (
                <li
                  key={i}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-sm font-medium text-[#F8FAFC] transition-colors duration-200 hover:border-[#06B6D4]/50"
                >
                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#06B6D4]"></span>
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
