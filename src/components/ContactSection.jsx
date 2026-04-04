'use client'

import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'
import {
  GitHubIcon,
  LinkedInIcon,
} from '@/components/SocialIcons'

const contactTranslations = {
  es: {
    title: 'Contacto',
    subtitle: '¿Tienes un proyecto o una oportunidad? Hablemos.',
    email: 'robenson.louissaint.dev@gmail.com',
    emailLabel: 'Envíame un email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  en: {
    title: 'Contact',
    subtitle: 'Have a project or opportunity? Let\'s talk.',
    email: 'robenson.louissaint.dev@gmail.com',
    emailLabel: 'Send me an email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  fr: {
    title: 'Contact',
    subtitle: 'Vous avez un projet ou une opportunité ? Parlons-en.',
    email: 'robenson.louissaint.dev@gmail.com',
    emailLabel: 'Envoyez-moi un email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ContactIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-teal-500"
      />
    </svg>
  )
}

export function ContactSection() {
  const { language } = useLanguage()
  const t = contactTranslations[language]

  return (
    <div id="contacto" className="group relative scroll-mt-24 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/50 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 dark:border-zinc-700/50 dark:bg-zinc-900/50 dark:hover:shadow-teal-400/10">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-500 to-cyan-500" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">
      <h2 className="flex items-center text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 shadow-sm shadow-teal-500/20">
          <ContactIcon className="h-4 w-4 text-white" />
        </div>
        <span className="ml-3 gradient-heading font-bold">{t.title}</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {t.subtitle}
      </p>
      <div className="mt-5 space-y-3">
        <Link
          href={`mailto:${t.email}`}
          className="group flex items-center gap-3 rounded-xl border border-zinc-200/80 bg-white/60 px-4 py-3.5 text-sm shadow-sm transition-all duration-200 hover:border-teal-500/40 hover:bg-teal-50/60 hover:shadow-md dark:border-zinc-700/50 dark:bg-zinc-800/60 dark:hover:border-teal-400/40 dark:hover:bg-teal-900/20"
        >
          <MailIcon className="h-5 w-5 flex-none" />
          <div className="min-w-0 flex-auto">
            <p className="font-medium text-zinc-900 dark:text-zinc-100">{t.emailLabel}</p>
            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">{t.email}</p>
          </div>
        </Link>
        <div className="flex gap-3">
          <Link
            href="https://github.com/Robensonl/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200/80 bg-white/60 px-4 py-3 text-sm font-medium text-zinc-900 shadow-sm transition-all duration-200 hover:border-teal-500/40 hover:bg-teal-50/60 hover:shadow-md dark:border-zinc-700/50 dark:bg-zinc-800/60 dark:text-zinc-100 dark:hover:border-teal-400/40 dark:hover:bg-teal-900/20"
          >
            <GitHubIcon className="h-5 w-5 fill-zinc-500 transition group-hover:fill-teal-500" />
            {t.github}
          </Link>
          <Link
            href="https://www.linkedin.com/in/robensonlouissaint/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200/80 bg-white/60 px-4 py-3 text-sm font-medium text-zinc-900 shadow-sm transition-all duration-200 hover:border-teal-500/40 hover:bg-teal-50/60 hover:shadow-md dark:border-zinc-700/50 dark:bg-zinc-800/60 dark:text-zinc-100 dark:hover:border-teal-400/40 dark:hover:bg-teal-900/20"
          >
            <LinkedInIcon className="h-5 w-5 fill-zinc-500 transition group-hover:fill-teal-500" />
            {t.linkedin}
          </Link>
        </div>
      </div>
      </div>
    </div>
  )
}
