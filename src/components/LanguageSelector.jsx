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
    { code: 'ht', label: 'Kreyòl Ayisyen' },
  ]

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
            onClick={() => setLanguage(lang.code)}
            className={
              language === lang.code
                ? 'bg-[#06B6D4]/15 text-[#22D3EE] font-medium'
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
