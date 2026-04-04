'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { useLanguage } from '@/context/LanguageContext'

const newsletterTranslations = {
  es: {
    title: 'Mantente al día',
    description: 'Recibe notificaciones cuando publique nuevos proyectos, artículos o recursos sobre desarrollo y ciberseguridad.',
    placeholder: 'Tu correo electrónico',
    join: 'Suscribirme',
    sending: 'Enviando...',
    successTitle: '¡Gracias por suscribirte!',
    successMessage: '¡Suscripción exitosa! Revisa tu correo.',
    errorDefault: 'Error al suscribirse. Intenta de nuevo.',
    errorConnection: 'Error de conexión. Intenta de nuevo.',
  },
  en: {
    title: 'Stay up to date',
    description: 'Get notified when I publish new projects, articles or resources about development and cybersecurity.',
    placeholder: 'Your email address',
    join: 'Subscribe',
    sending: 'Sending...',
    successTitle: 'Thanks for subscribing!',
    successMessage: 'Subscription successful! Check your email.',
    errorDefault: 'Subscription failed. Please try again.',
    errorConnection: 'Connection error. Please try again.',
  },
  fr: {
    title: 'Restez informé',
    description: "Recevez des notifications lorsque je publie de nouveaux projets, articles ou ressources sur le développement et la cybersécurité.",
    placeholder: 'Votre adresse email',
    join: "S'abonner",
    sending: 'Envoi...',
    successTitle: 'Merci de vous être abonné !',
    successMessage: 'Abonnement réussi ! Vérifiez votre email.',
    errorDefault: "Échec de l'abonnement. Veuillez réessayer.",
    errorConnection: 'Erreur de connexion. Veuillez réessayer.',
  },
}

function MailIcon(props) {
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
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function CheckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M9 12.75L11.25 15 15 9.75"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const { language } = useLanguage()
  const t = newsletterTranslations[language]

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || ''
      const response = await fetch(`${apiBase}/api/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, language }),
      })

      if (response.ok) {
        setStatus('success')
        setMessage(t.successMessage)
        setEmail('')
      } else {
        const data = await response.json()
        setStatus('error')
        setMessage(data.error || t.errorDefault)
      }
    } catch {
      setStatus('error')
      setMessage(t.errorConnection)
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50 p-6 dark:border-teal-800/40 dark:bg-teal-900/10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500">
            <CheckIcon className="h-6 w-6 stroke-white" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-teal-900 dark:text-teal-100">
              {t.successTitle}
            </h2>
            <p className="text-sm text-teal-700 dark:text-teal-300">
              {message}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/50 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 dark:border-zinc-700/50 dark:bg-zinc-900/50 dark:hover:shadow-teal-400/10"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">
      <h2 className="flex items-center text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 shadow-sm shadow-teal-500/20">
          <MailIcon className="h-4 w-4 text-white" />
        </div>
        <span className="ml-3 gradient-heading font-bold">{t.title}</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {t.description}
      </p>
      <div className="mt-6 flex items-center">
        <span className="flex min-w-0 flex-auto p-px">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (status === 'error') setStatus('idle')
            }}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            required
            disabled={status === 'loading'}
            className="w-full appearance-none rounded-[calc(var(--radius-md)-1px)] bg-white px-3 py-[calc(--spacing(2)-1px)] shadow-md shadow-zinc-800/5 outline outline-zinc-900/10 placeholder:text-zinc-400 focus:ring-4 focus:ring-zinc-500/10 focus:outline-zinc-400 disabled:opacity-50 sm:text-sm dark:bg-zinc-700/15 dark:text-zinc-200 dark:outline-zinc-700 dark:placeholder:text-zinc-500 dark:focus:ring-zinc-500/10 dark:focus:outline-zinc-500"
          />
        </span>
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`ml-4 flex-none inline-flex items-center gap-2 justify-center rounded-md py-2 px-3 text-sm font-semibold outline-offset-2 transition-all duration-300 ${
            email.trim()
              ? 'bg-teal-500 text-white hover:bg-teal-600 active:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400'
              : 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600'
          } disabled:opacity-50`}
        >
          {status === 'loading' ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {t.sending}
            </span>
          ) : (
            t.join
          )}
        </button>
      </div>
      {status === 'error' && (
        <p className="mt-3 text-sm text-red-500 dark:text-red-400">
          {message}
        </p>
      )}
      </div>
    </form>
  )
}
