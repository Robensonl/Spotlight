'use client'

import { Container } from '@/components/Container'
import { IPPProgramSection } from '@/components/IPPProgramSection'
import { TripleTenSection } from '@/components/TripleTenSection'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

export function EducationContent() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl animate-fade-in-up">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl gradient-text">
          {t.education.title}
        </h1>
        <div className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-sky-500" />
        <p className="mt-6 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t.education.intro}
        </p>
      </header>
      <div className="mt-16 space-y-16 sm:mt-20">
        <IPPProgramSection />
        <TripleTenSection />
      </div>
    </Container>
  )
}
