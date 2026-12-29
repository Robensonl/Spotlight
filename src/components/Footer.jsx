'use client'

import Link from 'next/link'

import { ContainerInner, ContainerOuter } from '@/components/Container'
import { CVDownloader } from '@/components/CVDownloader'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

const footerTranslations = {
  es: { rights: 'Todos los derechos reservados.' },
  en: { rights: 'All rights reserved.' },
  fr: { rights: 'Tous droits réservés.' },
  ht: { rights: 'Tout dwa rezève.' },
}

function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="transition hover:text-teal-500 dark:hover:text-teal-400"
    >
      {children}
    </Link>
  )
}

export function Footer() {
  const { language } = useLanguage()
  const t = translations[language]
  const ft = footerTranslations[language] || footerTranslations.es

  return (
    <footer className="mt-32 flex-none">
      <ContainerOuter>
        <div className="border-t border-zinc-100 pt-10 pb-16 dark:border-zinc-700/40">
          <ContainerInner>
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                <NavLink href="/about">{t.nav.about}</NavLink>
                <NavLink href="/education">{t.nav.education}</NavLink>
                {/*<NavLink href="/articles">{t.nav.articles}</NavLink>*/}
                <NavLink href="/projects">{t.nav.projects}</NavLink>
                <NavLink href="/uses">{t.nav.uses}</NavLink>
                <NavLink href="/#contacto">{t.nav.contact}</NavLink>
              </div>
              <CVDownloader />
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                &copy; {new Date().getFullYear()} Robenson Louissaint. {ft.rights}
              </p>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
