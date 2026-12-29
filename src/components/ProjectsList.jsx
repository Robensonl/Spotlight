'use client'

import { Container } from '@/components/Container'
import { ProjectCaseStudyCard } from '@/components/ProjectCaseStudyCard'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { projectCopy } from '@/lib/projectCatalog'

export function ProjectsList() {
  const { language } = useLanguage()
  const t = translations[language]
  const copy = projectCopy[language] || projectCopy.en

  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-secondary">
          {copy.projects.length} {copy.count}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          {t.projects.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#CBD5E1] md:text-lg">
          {t.projects.intro}
        </p>
      </header>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {copy.projects.map((project) => (
          <ProjectCaseStudyCard
            key={project.name}
            project={project}
            copy={copy}
          />
        ))}
      </div>
    </Container>
  )
}
