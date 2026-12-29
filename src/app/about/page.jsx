'use client'

import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import {
  GitHubIcon,
  LinkedInIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/avatar.jpg'
import { translations } from '@/lib/translations'
import { useLanguage } from '@/context/LanguageContext'
import { TypewriterText } from '@/components/TypewriterText'
import { useEffect, useState, useRef } from 'react'

function AnimatedSubtitle({ text, interval = 30000, delay = 1200 }) {
  const [visible, setVisible] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    function cycle() {
      setVisible(false)
      const showTimer = setTimeout(() => setVisible(true), delay)
      return showTimer
    }

    const showTimer = cycle()
    timerRef.current = setInterval(() => {
      cycle()
    }, interval)

    return () => {
      clearTimeout(showTimer)
      clearInterval(timerRef.current)
    }
  }, [text, interval, delay])

  return (
    <p
      className={`mt-3 text-lg font-bold tracking-wide sm:text-xl gradient-text transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      {text}
    </p>
  )
}

function SocialLink({ className, href, children, icon: Icon }) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex items-center text-sm font-medium text-zinc-800 transition-all duration-300 hover:text-teal-500 hover:translate-x-1 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition-all duration-300 group-hover:fill-teal-500 group-hover:scale-110" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

function HighlightedParagraph({ text, index }) {
  const highlights = [
    'Ingeniería en Informática', 'Ciberseguridad', 'TripleTen', 'Software Engineering',
    'Computer Engineering', 'Cybersecurity', 'Ingénierie Informatique', 'Cybersécurité',
    'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Express',
    'MERN', 'full-stack', 'full stack',
    'OWASP', 'Security-First',
    'IPP', 'Instituto Profesional Providencia',
    'seguridad', 'seguro', 'security', 'secure', 'sécurité', 'sûr',
    'resilientes', 'resilient', 'résilients',
    'ágiles', 'agile', 'agiles',
  ]

  const regex = new RegExp(`(${highlights.map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  const parts = text.split(regex)

  return (
    <p
      className="animate-fade-in-up leading-relaxed"
      style={{ animationDelay: `${(index + 1) * 150}ms` }}
    >
      {parts.map((part, i) =>
        highlights.some(h => h.toLowerCase() === part.toLowerCase()) ? (
          <span key={i} className="font-semibold text-[#22D3EE]">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  )
}

export const dynamic = 'force-dynamic'

export default function About() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="group mx-auto max-w-xs cursor-pointer px-2.5 lg:max-w-none">
            <div className="avatar-circle mx-auto h-64 w-64 rounded-full border-2 border-[#06B6D4] ring-4 ring-[#06B6D4]/15 shadow-lg shadow-[#06B6D4]/10 lg:h-80 lg:w-80">
              <Image
                src={portraitImage}
                alt="Robenson Louissaint"
                sizes="(min-width: 1024px) 20rem, 16rem"
                className="h-full w-full rounded-full bg-zinc-100 object-cover object-top transition-all duration-500 ease-out group-hover:scale-105 dark:bg-zinc-800"
              />
            </div>
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="animate-fade-in-up text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            <TypewriterText text={t.about.title} speed={40} interval={30000} />
          </h1>
          {t.about.subtitle && (
            <AnimatedSubtitle text={t.about.subtitle} interval={30000} delay={1200} />
          )}
          <div className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-sky-500 animate-fade-in-up" style={{ animationDelay: '150ms' }} />
          <div className="mt-8 max-w-3xl space-y-6 text-base leading-relaxed text-[#CBD5E1]">
            {t.about.bio.map((paragraph, index) => (
              <HighlightedParagraph key={index} text={paragraph} index={index} />
            ))}
          </div>
          {t.about.sections && (
            <div className="mt-10 space-y-8">
              {t.about.sections.map((section, index) => (
                <div
                  key={index}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${(t.about.bio.length + index + 1) * 150}ms` }}
                >
                  <h3 className="flex items-center gap-2 text-lg font-bold gradient-heading">
                    <span className="text-xl">{section.icon}</span>
                    {section.title}
                  </h3>
                  <div className="mt-2 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
                    <HighlightedParagraph text={section.text} index={t.about.bio.length + index} />
                  </div>
                </div>
              ))}
            </div>
          )}
          <article
            aria-labelledby="ai-philosophy-title"
            className="mt-10 rounded-2xl border border-[#1E293B] border-l-4 border-l-[#06B6D4] bg-[#131922] p-6 sm:p-7"
          >
            <h2
              id="ai-philosophy-title"
              className="text-lg font-semibold leading-7 text-[#F8FAFC] sm:text-xl"
            >
              {t.about.aiPhilosophy.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-[#CBD5E1]">
              {t.about.aiPhilosophy.text}
            </p>
          </article>
        </div>
        <div className="lg:pl-20">
          <ul role="list" className="animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <SocialLink href="https://github.com/Robensonl" icon={GitHubIcon}>
              {t.about.github}
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/robenson-louissaint/" icon={LinkedInIcon} className="mt-4">
              {t.about.linkedin}
            </SocialLink>
            <SocialLink
              href="mailto:robenson.louissaint.dev@gmail.com"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              robenson.louissaint.dev@gmail.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
