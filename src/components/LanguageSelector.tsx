'use client'

import { useLanguage } from '@/context/LanguageContext'
import {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
} from '@/components/Dropdown'

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage()

  const languages = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
  ] as const

  const currentLabel = languages.find((lang) => lang.code === language)?.label || 'Language'

  return (
    <Dropdown>
      <DropdownButton className="text-xs sm:text-sm">
        {currentLabel}
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </DropdownButton>
      <DropdownMenu>
        {languages.map((lang) => (
          <DropdownItem
            key={lang.code}
            onClick={() => setLanguage(lang.code as 'es' | 'en' | 'fr')}
            className={
              language === lang.code
                ? 'bg-teal-100 text-teal-900 dark:bg-teal-900 dark:text-teal-100 font-semibold'
                : ''
            }
          >
            {lang.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    </Dropdown>
  )
}
