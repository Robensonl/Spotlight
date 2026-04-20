'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

import image1 from '@/images/photos/image-1.jpg'
import image2 from '@/images/photos/image-2.jpg'
import image3 from '@/images/photos/image-3.jpg'
import image4 from '@/images/photos/image-4.jpg'
import image5 from '@/images/photos/image-5.jpg'

const images = [image1, image2, image3, image4, image5]

const photoProjects = [
  { href: 'https://www.educben.mooo.com/',                           label: 'Around the U.S.',        sub: 'Full Stack App'  },
  { href: 'https://news-explorer-frontend-six.vercel.app/',          label: 'News Explorer',          sub: 'Frontend React'  },
  { href: 'https://robensonl.github.io/web_project_coffeeshop/',     label: 'Cafetería Triple Peaks', sub: 'Web Site'        },
  { href: 'https://github.com/Robensonl/news-explorer-backend',      label: 'News Explorer API',      sub: 'Backend REST'    },
  { href: 'https://github.com/Robensonl/web_project_library_es',     label: 'Biblioteca Triple Peaks',sub: 'Web Project'     },
]

const alts = [
  'Around the U.S. - Full Stack App',
  'News Explorer Frontend',
  'Cafetería Triple Peaks Website',
  'News Explorer Backend API',
  'Biblioteca Triple Peaks',
]

const seeMoreText = {
  es: 'Ver más',
  en: 'See more',
  fr: 'Voir plus',
}

const seeLessText = {
  es: 'Ver menos',
  en: 'See less',
  fr: 'Voir moins',
}

export function PhotosGrid() {
  const { language } = useLanguage()
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="mt-16 sm:mt-20">
      {/* Desktop: all 5 in one row */}
      <div className="mx-auto hidden max-w-7xl gap-5 px-8 lg:grid lg:grid-cols-5">
        {images.map((image, i) => (
          <PhotoCard key={i} image={image} index={i} />
        ))}
      </div>

      {/* Mobile/Tablet: show 2 initially, expand to all */}
      <div className="lg:hidden">
        <div className="mx-auto grid max-w-sm grid-cols-2 gap-4 px-6 sm:max-w-2xl sm:grid-cols-3 sm:px-6">
          {images.slice(0, expanded ? images.length : 2).map((image, i) => (
            <PhotoCard key={i} image={image} index={i} />
          ))}
        </div>

        {/* Ver más / Ver menos button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setExpanded(!expanded)}
            className="group flex items-center gap-2 rounded-full bg-zinc-800/5 px-5 py-2.5 text-sm font-medium text-zinc-700 ring-1 ring-zinc-900/10 transition-all duration-300 hover:bg-teal-500/10 hover:text-teal-600 hover:ring-teal-500/30 dark:bg-white/5 dark:text-zinc-300 dark:ring-white/10 dark:hover:bg-teal-500/10 dark:hover:text-teal-400 dark:hover:ring-teal-400/30"
          >
            <span>{expanded ? seeLessText[language] : seeMoreText[language]}</span>
            <svg
              className={`h-4 w-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function PhotoCard({ image, index }) {
  return (
    <Link
      href={photoProjects[index].href}
      target="_blank"
      rel="noopener noreferrer"
      className="animate-fade-in-up group relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-100 shadow-md ring-1 ring-black/5 transition-all duration-500 ease-out hover:z-10 hover:scale-[1.03] hover:shadow-2xl hover:shadow-teal-500/20 hover:ring-teal-400/40 dark:bg-zinc-800 dark:ring-white/5 dark:hover:shadow-teal-400/15"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Image
        src={image}
        alt={alts[index]}
        sizes="(min-width: 1024px) 20%, (min-width: 640px) 33vw, 50vw"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Always-visible project name label at bottom */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3 pb-3 pt-10">
        <p className="text-center text-xs font-semibold leading-tight text-white/90 drop-shadow sm:text-sm">
          {photoProjects[index].label}
        </p>
        <p className="mt-0.5 text-center text-[10px] font-medium text-teal-300/80 sm:text-xs">
          {photoProjects[index].sub}
        </p>
      </div>

      {/* Hover overlay with link icon */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/20 backdrop-blur-sm ring-1 ring-teal-300/40 transition-transform duration-300 group-hover:scale-110">
          <svg className="h-4 w-4 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </div>
      </div>

      {/* Bottom gradient bar on hover */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </Link>
  )
}
