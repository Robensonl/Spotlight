'use client'

import { useLanguage } from '@/context/LanguageContext'

const statsData = {
  es: {
    title: 'Logros',
    stats: [
      { value: '5+', label: 'Proyectos completados' },
      { value: '65+', label: 'Tests automatizados' },
      { value: '800+', label: 'Horas de formación' },
      { value: '4', label: 'Apps desplegadas' },
    ],
  },
  en: {
    title: 'Achievements',
    stats: [
      { value: '5+', label: 'Projects completed' },
      { value: '65+', label: 'Automated tests' },
      { value: '800+', label: 'Training hours' },
      { value: '4', label: 'Deployed apps' },
    ],
  },
  fr: {
    title: 'Réalisations',
    stats: [
      { value: '5+', label: 'Projets terminés' },
      { value: '65+', label: 'Tests automatisés' },
      { value: '800+', label: 'Heures de formation' },
      { value: '4', label: 'Apps déployées' },
    ],
  },
}

function ChartIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M3 3v18h18"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <path
        d="M7 14l4-4 4 4 5-6"
        className="stroke-teal-500"
      />
    </svg>
  )
}

export function StatsSection() {
  const { language } = useLanguage()
  const t = statsData[language] || statsData.es

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <ChartIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">{t.title}</span>
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-4">
        {t.stats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col items-center rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/50"
          >
            <span className="text-2xl font-bold text-teal-500">
              {stat.value}
            </span>
            <span className="mt-1 text-center text-xs text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
