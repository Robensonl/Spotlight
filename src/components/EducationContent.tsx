'use client'

import { SimpleLayout } from '@/components/SimpleLayout'
import { IPPProgramSection } from '@/components/IPPProgramSection'
import { TripleTenSection } from '@/components/TripleTenSection'
import { SkillsSection } from '@/components/SkillsSection'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

export function EducationContent() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <SimpleLayout
      title={t.education.title}
      intro={t.education.intro}
    >
      <div className="space-y-16">
        <IPPProgramSection />
        <TripleTenSection />
        <SkillsSection />
      </div>
    </SimpleLayout>
  )
}
