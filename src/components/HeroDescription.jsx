'use client'

import { useEffect, useState } from 'react'
import { translations } from '@/lib/translations'
import { useLanguage } from '@/context/LanguageContext'

export function HeroDescription() {
  const { language } = useLanguage()
  const t = translations[language]
  const raw = t.home.description
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 400)
    return () => clearTimeout(timer)
  }, [])

  // Split on {keyword} markers
  const parts = raw.split(/(\{[^}]+\})/)

  return (
    <p
      className={`mt-6 text-base leading-[1.6] text-zinc-600 dark:text-zinc-400 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {parts.map((part, i) => {
        const match = part.match(/^\{(.+)\}$/)
        if (match) {
          return (
            <span
              key={i}
              className="font-semibold text-teal-600 dark:text-teal-400 inline-block animate-fade-in-up"
              style={{ animationDelay: `${600 + i * 120}ms` }}
            >
              {match[1]}
            </span>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </p>
  )
}
