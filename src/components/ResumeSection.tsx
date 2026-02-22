'use client'

import Image, { type ImageProps } from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { Button } from '@/components/Button'
import logoIPP from '@/images/logos/ipp.svg'
import logoTripleTen from '@/images/logos/tripleten.svg'

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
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
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const t = {
  es: {
    sectionTitle: 'Educación y Experiencia',
    downloadCV: 'Descargar CV',
    tripleten: {
      company: 'TripleTen',
      title: 'Software Engineer Program (Completado)',
      start: 'Marzo 2025',
      end: 'Febrero 2026',
    },
    ipp: {
      company: 'Instituto Profesional Providencia (IPP)',
      title: 'Ingeniería en Informática Mención Ciberseguridad',
      start: 'Julio 2022',
      end: 'En Curso',
    },
  },
  en: {
    sectionTitle: 'Education & Experience',
    downloadCV: 'Download CV',
    tripleten: {
      company: 'TripleTen',
      title: 'Software Engineer Program (Completed)',
      start: 'March 2025',
      end: 'February 2026',
    },
    ipp: {
      company: 'Instituto Profesional Providencia (IPP)',
      title: 'Computer Engineering - Cybersecurity Specialization',
      start: 'July 2022',
      end: 'In Progress',
    },
  },
  fr: {
    sectionTitle: 'Éducation et Expérience',
    downloadCV: 'Télécharger CV',
    tripleten: {
      company: 'TripleTen',
      title: 'Programme Software Engineer (Terminé)',
      start: 'Mars 2025',
      end: 'Février 2026',
    },
    ipp: {
      company: 'Instituto Profesional Providencia (IPP)',
      title: 'Ingénierie Informatique - Spécialisation Cybersécurité',
      start: 'Juillet 2022',
      end: 'En Cours',
    },
  },
}

interface RoleData {
  company: string
  title: string
  logo: ImageProps['src']
  startLabel: string
  startDateTime: string
  endLabel: string
  endDateTime: string
}

function RoleItem({ role }: { role: RoleData }) {
  return (
    <li className="flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        <Image src={role.logo} alt="" className="h-7 w-7" unoptimized />
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">
          {role.title}
        </dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
          aria-label={`${role.startLabel} until ${role.endLabel}`}
        >
          <time dateTime={role.startDateTime}>{role.startLabel}</time>{' '}
          <span aria-hidden="true">—</span>{' '}
          <time dateTime={role.endDateTime}>{role.endLabel}</time>
        </dd>
      </dl>
    </li>
  )
}

export function ResumeSection() {
  const { language } = useLanguage()
  const tr = t[language as keyof typeof t] || t.es

  const roles: RoleData[] = [
    {
      company: tr.tripleten.company,
      title: tr.tripleten.title,
      logo: logoTripleTen,
      startLabel: tr.tripleten.start,
      startDateTime: '2025-03-01',
      endLabel: tr.tripleten.end,
      endDateTime: '2026-02-28',
    },
    {
      company: tr.ipp.company,
      title: tr.ipp.title,
      logo: logoIPP,
      startLabel: tr.ipp.start,
      startDateTime: '2022-07-01',
      endLabel: tr.ipp.end,
      endDateTime: new Date().getFullYear().toString(),
    },
  ]

  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">{tr.sectionTitle}</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {roles.map((role, roleIndex) => (
          <RoleItem key={roleIndex} role={role} />
        ))}
      </ol>
      <Button href="/cv" variant="secondary" className="group mt-6 w-full">
        {tr.downloadCV}
        <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50" />
      </Button>
    </div>
  )
}
