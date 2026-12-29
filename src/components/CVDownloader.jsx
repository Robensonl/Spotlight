'use client'

import { useLanguage } from '@/context/LanguageContext'

export function CVDownloader({ className = '' }) {
  const { language } = useLanguage()

  const cvFiles = {
    es: {
      label: 'Descargar CV',
      filename: 'Robenson_Louissaint_CV_ES.pdf',
    },
    en: {
      label: 'Download CV',
      filename: 'Robenson_Louissaint_CV_EN.pdf',
    },
    fr: {
      label: 'Télécharger CV',
      filename: 'Robenson_Louissaint_CV_FR.pdf',
    },
    ht: {
      label: 'Telechaje CV (an anglè)',
      filename: 'Robenson_Louissaint_CV_EN.pdf',
    },
  }

  const currentCV = cvFiles[language] || cvFiles.es

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = `/cv/${currentCV.filename}`
    link.download = currentCV.filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-4 py-2 text-sm font-semibold text-[#0B0F14] transition hover:bg-[#0891B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${className}`}
    >
      <svg
        className="h-4 w-4 text-[#0B0F14]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
      {currentCV.label}
    </button>
  )
}
