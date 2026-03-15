'use client'

import { TypewriterText } from '@/components/TypewriterText'

export function HomeHeroTitle() {
  return (
    <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
      <TypewriterText
        text="Ingeniero en Informática | Especialista en Ciberseguridad"
        speed={35}
      />
    </h1>
  )
}
