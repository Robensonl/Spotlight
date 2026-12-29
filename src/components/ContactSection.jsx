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
    whatsapp: 'WhatsApp',
    whatsappAriaLabel: 'Escríbeme por WhatsApp',
  },
  en: {
    title: 'Contact',
    subtitle: 'Have a project or opportunity? Let\'s talk.',
    email: 'robenson.louissaint.dev@gmail.com',
    emailLabel: 'Send me an email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    whatsappAriaLabel: 'Message me on WhatsApp',
  },
  fr: {
    title: 'Contact',
    subtitle: 'Vous avez un projet ou une opportunité ? Parlons-en.',
    email: 'robenson.louissaint.dev@gmail.com',
    emailLabel: 'Envoyez-moi un email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    whatsappAriaLabel: 'Écrivez-moi sur WhatsApp',
  },
  ht: {
    title: 'Kontak',
    subtitle: 'Ou gen yon pwojè oswa yon opòtinite? Ann pale.',
    email: 'robenson.louissaint.dev@gmail.com',
    emailLabel: 'Voye yon imèl ban mwen',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    whatsappAriaLabel: 'Ekri m sou WhatsApp',
  },
}

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20.25 11.5a8.25 8.25 0 0 1-12.1 7.3L3.75 20l1.2-4.15A8.25 8.25 0 1 1 20.25 11.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 8.3c.25-.55.5-.6.75-.6h.5c.2 0 .4.05.55.4l.7 1.65c.1.25.1.45-.05.65l-.5.65c-.15.15-.2.35-.05.6.4.7 1.1 1.4 1.8 1.8.25.15.45.1.6-.05l.65-.5c.2-.15.4-.15.65-.05l1.65.7c.35.15.4.35.4.55v.5c0 .25-.05.5-.6.75-.55.25-1.4.4-2.55-.05-1.2-.45-2.45-1.45-3.5-2.5s-2.05-2.3-2.5-3.5c-.45-1.15-.3-2 .05-2.55Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-[#06B6D4]"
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
        className="stroke-[#06B6D4]"
      />
    </svg>
  )
}

export function ContactSection() {
  const { language } = useLanguage()
  const t = contactTranslations[language] || contactTranslations.es

  return (
    <div id="contacto" className="group relative scroll-mt-24 overflow-hidden rounded-2xl border border-[#1E293B] bg-[#131922] p-6 transition-all duration-300 hover:border-[#06B6D4]/50">
      <div className="relative">
      <h2 className="flex items-center text-base font-semibold text-[#F8FAFC]">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#06B6D4]/20 bg-[#06B6D4]/10">
          <ContactIcon className="h-4 w-4 text-[#06B6D4]" />
        </div>
        <span className="ml-3 gradient-heading font-bold">{t.title}</span>
      </h2>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
        {t.subtitle}
      </p>
      <div className="mt-5 space-y-3">
        <Link
          href={`mailto:${t.email}`}
          className="group flex items-center gap-3 rounded-xl border border-[#1E293B] bg-[#131922] px-4 py-3.5 text-base transition-all duration-200 hover:border-[#06B6D4]/50"
        >
          <MailIcon className="h-5 w-5 flex-none stroke-[#06B6D4]" />
          <div className="min-w-0 flex-auto">
            <p className="font-medium text-[#F8FAFC]">{t.emailLabel}</p>
            <p className="truncate text-sm text-[#06B6D4]">{t.email}</p>
          </div>
        </Link>
        <div className="flex gap-3">
          <Link
            href="https://github.com/Robensonl/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#1E293B] bg-[#131922] px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:border-[#06B6D4]/50"
          >
            <GitHubIcon className="h-5 w-5 fill-[#F8FAFC]" />
            {t.github}
          </Link>
          <Link
            href="https://www.linkedin.com/in/robenson-louissaint/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#1E293B] bg-[#131922] px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-all duration-200 hover:border-[#06B6D4]/50"
          >
            <LinkedInIcon className="h-5 w-5 fill-[#F8FAFC]" />
            {t.linkedin}
          </Link>
        </div>
        <a
          href="https://wa.me/14389781973"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsappAriaLabel}
          className="group flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#1E293B] bg-[#131922] px-4 py-3 text-base font-medium text-[#F8FAFC] transition-all duration-200 hover:border-[#06B6D4]/50"
        >
          <WhatsAppIcon className="h-5 w-5 stroke-[#06B6D4]" />
          <span>{t.whatsapp}</span>
        </a>
      </div>
      </div>
    </div>
  )
}
