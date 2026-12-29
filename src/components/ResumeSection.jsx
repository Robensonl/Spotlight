'use client'

import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { CVDownloader } from '@/components/CVDownloader'
import logoIPP from '@/images/logos/ipp.svg'
import logoTripleTen from '@/images/logos/tripleten.svg'

function BriefcaseIcon(props) {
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
        className="fill-[#06B6D4]/10 stroke-[#06B6D4]"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-[#06B6D4]"
      />
    </svg>
  )
}

function ArrowDownIcon(props) {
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
    freelance: {
      company: 'Desarrollador Freelance',
      title: 'DevSecOps Engineer | Application Security',
      start: 'Enero 2024',
      end: 'Presente',
    },
    tripleten: {
      company: 'TripleTen',
      title: 'Software Engineer Program (Completado)',
      start: 'Noviembre 2024',
      end: 'Febrero 2026',
    },
    ipp: {
      company: 'Instituto Profesional Providencia (IPP)',
      title: 'Ingeniería en Informática Mención Ciberseguridad',
      start: 'Julio 2022',
      end: 'Titulado con Distinción Máxima (2026)',
    },
  },
  en: {
    sectionTitle: 'Education & Experience',
    downloadCV: 'Download CV',
    freelance: {
      company: 'Freelance Developer',
      title: 'DevSecOps Engineer | Application Security',
      start: 'January 2024',
      end: 'Present',
    },
    tripleten: {
      company: 'TripleTen',
      title: 'Software Engineer Program (Completed)',
      start: 'November 2024',
      end: 'February 2026',
    },
    ipp: {
      company: 'Instituto Profesional Providencia (IPP)',
      title: 'Computer Engineering - Cybersecurity Specialization',
      start: 'July 2022',
      end: 'Graduated with Highest Distinction (2026)',
    },
  },
  fr: {
    sectionTitle: 'Éducation et Expérience',
    downloadCV: 'Télécharger CV',
    freelance: {
      company: 'Développeur Freelance',
      title: 'DevSecOps Engineer | Sécurité des applications',
      start: 'Janvier 2024',
      end: 'Présent',
    },
    tripleten: {
      company: 'TripleTen',
      title: 'Programme Software Engineer (Terminé)',
      start: 'Novembre 2024',
      end: 'Février 2026',
    },
    ipp: {
      company: 'Instituto Profesional Providencia (IPP)',
      title: 'Ingénierie Informatique - Spécialisation Cybersécurité',
      start: 'Juillet 2022',
      end: 'Diplômé avec Distinction maximale (2026)',
    },
  },
  ht: {
    sectionTitle: 'Edikasyon ak Eksperyans',
    downloadCV: 'Telechaje CV',
    freelance: { company: 'Devlopè endepandan', title: 'DevSecOps Engineer', start: 'Janvye 2024', end: 'Kounye a' },
    tripleten: { company: 'TripleTen', title: 'Pwogram Software Engineering (Fini)', start: 'Novanm 2024', end: 'Fevriye 2026' },
    ipp: { company: 'Instituto Profesional Providencia (IPP)', title: 'Jeni Enfòmatik — Sibèsekirite', start: 'Jiyè 2022', end: 'Distinction Maksimòm (2026)' },
  },
}

// Freelance icon component
function CodeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 4L4 12L8 20M16 4L20 12L16 20"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-[#06B6D4]"
      />
    </svg>
  )
}

function RoleItem({ role, index }) {
  return (
    <li
      className="flex gap-4 rounded-xl p-3 animate-fade-in-up transition-all duration-200 hover:bg-zinc-50/80 dark:hover:bg-zinc-800/40"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="relative mt-1 flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white shadow-md ring-2 ring-teal-500/20 dark:bg-zinc-800 dark:ring-teal-400/20">
        {role.logo ? (
          <Image src={role.logo} alt="" className="h-7 w-7" unoptimized />
        ) : role.icon ? (
          <role.icon className="h-6 w-6" />
        ) : null}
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
  const tr = t[language] || t.es

  const roles = [
    {
      company: tr.tripleten.company,
      title: tr.tripleten.title,
      logo: logoTripleTen,
      startLabel: tr.tripleten.start,
      startDateTime: '2024-11-01',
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
      endDateTime: '2026',
    },
  ]

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/50 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 dark:border-zinc-700/50 dark:bg-zinc-900/50 dark:hover:shadow-teal-400/10">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">
      <h2 className="flex items-center text-base font-semibold text-[#F8FAFC]">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#06B6D4]/20 bg-[#06B6D4]/10">
          <BriefcaseIcon className="h-4 w-4 text-[#06B6D4]" />
        </div>
        <span className="ml-3 gradient-heading font-bold">{tr.sectionTitle}</span>
      </h2>
      <ol className="mt-6 space-y-2">
        {roles.map((role, roleIndex) => (
          <RoleItem key={roleIndex} role={role} index={roleIndex} />
        ))}
      </ol>
      <CVDownloader className="mt-6 w-full" />
      </div>
    </div>
  )
}
