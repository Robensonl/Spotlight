'use client'

import { TypewriterText } from '@/components/TypewriterText'
import { translations } from '@/lib/translations'
import { useLanguage } from '@/context/LanguageContext'

export function HomeHeroTitle() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl leading-[1.15] gradient-text">
      <TypewriterText
        text={t.home.title}
        speed={35}
        interval={30000}
      />
    </h1>
  )
}
