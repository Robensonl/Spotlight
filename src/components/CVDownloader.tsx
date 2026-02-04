'use client'

import { useLanguage } from '@/context/LanguageContext'

export function CVDownloader() {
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
  }

  const currentCV = cvFiles[language as keyof typeof cvFiles]

  const handleDownload = () => {
    // Crear un enlace temporal para descargar el archivo
    const link = document.createElement('a')
    link.href = `/cv/${currentCV.filename}`
    link.download = currentCV.filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <button
      onClick={handleDownload}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-teal-500 text-white font-medium text-sm hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 transition"
    >
      <svg
        className="w-4 h-4"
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
