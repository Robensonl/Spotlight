'use client'

import Link from 'next/link'
import { Container } from '@/components/Container'
import { ContactSection } from '@/components/ContactSection'
import { CVDownloader } from '@/components/CVDownloader'
import { ProjectCaseStudyCard } from '@/components/ProjectCaseStudyCard'
import { ResumeSection } from '@/components/ResumeSection'
import { TypewriterText } from '@/components/TypewriterText'
import { WelcomeCard } from '@/components/WelcomeCard'
import { useLanguage } from '@/context/LanguageContext'
import { projectCopy } from '@/lib/projectCatalog'

const content = {
  en: {
    location: 'Welcome · Engineering reliable and secure applications',
    title: 'Software Developer focused on secure applications.',
    intro: 'I am a Montréal-based software developer with a strong focus on cybersecurity, ethical hacking and application security. I build practical full-stack applications and security-minded backend systems.',
    projects: 'Selected work',
    allProjects: 'All projects',
    skills: 'Technical focus',
    education: 'Education',
    contact: 'Get in touch',
    about: 'About me',
    source: 'Source code',
    visit: 'Visit project',
    demo: 'Live demo',
    availability: ['Application Security', 'Full Stack', 'DevSecOps', 'Cybersecurity'],
    skillsDetails: [
      ['Full Stack', 'React, JavaScript, Node.js, Express, REST APIs'],
      ['Application Security', 'JWT, bcrypt, OWASP, authentication, authorization, validation'],
      ['DevSecOps', 'Docker, Nginx, Git, CI/CD security, Cloud Security'],
    ],
    welcomeCard: {
      portfolio: 'Engineering portfolio',
      eyebrow: 'Digital home',
      title: 'Welcome to my space',
      focus: 'Application Security',
      description: 'A place where secure engineering, full-stack development and continuous learning meet.',
      stackLabel: 'Technical focus',
      status: 'Open to opportunities',
      cta: 'Explore my work',
    },
    educationDetails: [
      ['Computer Engineering — Cybersecurity Specialization', 'IPP · Graduated with Highest Distinction (2026)'],
      ['Software Engineering Program', 'TripleTen · Completed (2026)'],
    ],
  },
  es: {
    location: 'Bienvenido · Construyendo aplicaciones confiables y seguras',
    title: 'Desarrollador de software enfocado en aplicaciones seguras.',
    intro: 'Soy desarrollador de software en Montréal, con fuerte orientación hacia la ciberseguridad, el hacking ético y la seguridad de aplicaciones. Construyo aplicaciones full stack prácticas y sistemas backend atentos a la seguridad.',
    projects: 'Proyectos seleccionados',
    allProjects: 'Todos los proyectos',
    skills: 'Enfoque técnico',
    education: 'Educación',
    contact: 'Contacto',
    about: 'Sobre mí',
    source: 'Código fuente',
    visit: 'Visitar proyecto',
    demo: 'Demo en vivo',
    availability: ['Seguridad de aplicaciones', 'Full Stack', 'DevSecOps', 'Ciberseguridad'],
    skillsDetails: [
      ['Full Stack', 'React, JavaScript, Node.js, Express, API REST'],
      ['Seguridad de aplicaciones', 'JWT, bcrypt, OWASP, autenticación, autorización, validación'],
      ['DevSecOps', 'Docker, Nginx, Git, seguridad CI/CD, seguridad en la nube'],
    ],
    welcomeCard: {
      portfolio: 'Portafolio de ingeniería',
      eyebrow: 'Espacio digital',
      title: 'Bienvenido a mi espacio',
      focus: 'Seguridad de aplicaciones',
      description: 'Un espacio donde se encuentran la ingeniería segura, el desarrollo full stack y el aprendizaje continuo.',
      stackLabel: 'Enfoque técnico',
      status: 'Disponible para oportunidades',
      cta: 'Explorar mis proyectos',
    },
    educationDetails: [
      ['Ingeniería Informática — Especialización en Ciberseguridad', 'IPP · Titulado con Distinción Máxima (2026)'],
      ['Programa Software Engineering', 'TripleTen · Completado (2026)'],
    ],
  },
  fr: {
    location: 'Bienvenue · Concevoir des applications fiables et sécurisées',
    title: 'Développeur logiciel spécialisé dans les applications sécurisées.',
    intro: 'Je suis développeur logiciel à Montréal, avec une forte orientation vers la cybersécurité, le hacking éthique et la sécurité applicative. Je développe des applications Full Stack pratiques et des systèmes backend axés sur la sécurité.',
    projects: 'Projets sélectionnés',
    allProjects: 'Tous les projets',
    skills: 'Focus technique',
    education: 'Éducation',
    contact: 'Me contacter',
    about: 'À propos',
    source: 'Code source',
    visit: 'Voir le projet',
    demo: 'Démo en direct',
    availability: ['Sécurité applicative', 'Full Stack', 'DevSecOps', 'Cybersécurité'],
    skillsDetails: [
      ['Full Stack', 'React, JavaScript, Node.js, Express, API REST'],
      ['Sécurité applicative', 'JWT, bcrypt, OWASP, authentification, autorisation, validation'],
      ['DevSecOps', 'Docker, Nginx, Git, sécurité CI/CD, sécurité cloud'],
    ],
    welcomeCard: {
      portfolio: 'Portfolio ingénierie',
      eyebrow: 'Espace numérique',
      title: 'Bienvenue dans mon espace',
      focus: 'Sécurité applicative',
      description: 'Un espace où se rencontrent ingénierie sécurisée, développement full stack et apprentissage continu.',
      stackLabel: 'Focus technique',
      status: 'Disponible pour des opportunités',
      cta: 'Explorer mes projets',
    },
    educationDetails: [
      ['Ingénierie informatique — Spécialisation cybersécurité', 'IPP · Diplômé avec Distinction maximale (2026)'],
      ['Programme Software Engineering', 'TripleTen · Terminé (2026)'],
    ],
  },
  ht: {
    location: 'Byenvini · Bati aplikasyon ki fyab epi ki sekirize',
    title: 'Devlopè lojisyèl ki konsantre sou aplikasyon an sekirite.',
    intro: 'Mwen se yon devlopè lojisyèl nan Monreyal, ak yon gwo anfaz sou sibèsekirite, pirataj etik ak sekirite aplikasyon. Mwen konstwi aplikasyon full stack pratik ak sistèm backend ki pran sekirite oserye.',
    projects: 'Pwojè chwazi',
    allProjects: 'Tout pwojè yo',
    skills: 'Fokis teknik',
    education: 'Fòmasyon',
    contact: 'Kontakte mwen',
    about: 'Sou mwen',
    source: 'Kòd sous',
    visit: 'Vizite pwojè a',
    demo: 'Demo an dirèk',
    availability: ['Sekirite aplikasyon', 'Full Stack', 'DevSecOps', 'Sibèsekirite'],
    skillsDetails: [
      ['Full Stack', 'React, JavaScript, Node.js, Express, API REST'],
      ['Sekirite aplikasyon', 'JWT, bcrypt, OWASP, otantifikasyon, otorizasyon, validasyon'],
      ['DevSecOps', 'Docker, Nginx, Git, sekirite CI/CD, sekirite cloud'],
    ],
    welcomeCard: {
      portfolio: 'Pòtfèy jeni',
      eyebrow: 'Espas dijital',
      title: 'Byenvini nan espas mwen',
      focus: 'Sekirite aplikasyon',
      description: 'Yon espas kote jeni an sekirite, devlopman full stack ak aprantisaj kontinyèl rankontre.',
      stackLabel: 'Fokis teknik',
      status: 'Disponib pou opòtinite',
      cta: 'Dekouvri pwojè mwen yo',
    },
    educationDetails: [
      ['Jeni Enfòmatik — Espesyalizasyon Sibèsekirite', 'IPP · Diplome ak Distinction Maksimòm (2026)'],
      ['Pwogram Software Engineering', 'TripleTen · Fini (2026)'],
    ],
  },
}

export default function Home() {
  const { language } = useLanguage()
  const t = content[language] || content.en
  const projectContent = projectCopy[language] || projectCopy.en

  return (
    <Container className="pt-12 sm:pt-20">
      <section className="grid items-center gap-10 border-b border-border-subtle pb-14 sm:gap-14 sm:pb-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="hero-status inline-flex items-center gap-2 font-mono text-sm font-medium text-accent-secondary">
            <span aria-hidden="true" className="hero-status-dot h-2 w-2 rounded-full bg-accent-primary" />
            <TypewriterText text={t.location} speed={45} interval={30000} />
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.04] tracking-tight text-text-primary sm:text-6xl">
            {t.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#CBD5E1] md:text-lg">{t.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#projects" className="inline-flex min-h-11 items-center rounded-lg bg-[#06B6D4] px-5 text-sm font-semibold text-[#0B0F14] transition hover:bg-[#0891B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]">
              {t.projects}
            </Link>
            <CVDownloader />
            <a href="mailto:robenson.louissaint.dev@gmail.com" className="inline-flex min-h-11 items-center rounded-lg border border-[#1E293B] bg-[#131922] px-4 text-sm font-semibold text-[#F8FAFC] transition hover:border-[#06B6D4]/50">
              {t.contact}
            </a>
          </div>
        </div>
        <WelcomeCard content={t.welcomeCard} />
      </section>

      <section id="projects" className="scroll-mt-24 border-b border-border-subtle py-14 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.16em] text-accent-secondary">{t.projects}</p>
            <h2 className="mt-2 text-3xl font-bold text-text-primary">{t.projects}</h2>
          </div>
          <Link href="/projects" className="text-base font-semibold text-accent-secondary underline decoration-accent-secondary/40 underline-offset-4 hover:text-[#22D3EE]">
            {t.allProjects} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {projectContent.projects.map((project) => (
            <ProjectCaseStudyCard
              key={project.name}
              project={project}
              copy={projectContent}
              headingLevel={3}
            />
          ))}
        </div>
      </section>

      <section className="grid gap-10 border-b border-border-subtle py-14 sm:grid-cols-2 sm:py-16">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.16em] text-accent-secondary">{t.skills}</p>
          <h2 className="mt-2 text-3xl font-bold text-text-primary">{t.skills}</h2>
          <dl className="mt-6 space-y-4 text-sm">
            {t.skillsDetails.map(([title, details]) => (
              <div key={title}>
                <dt className="font-semibold text-text-primary">{title}</dt>
                <dd className="mt-1 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">{details}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.16em] text-accent-secondary">{t.education}</p>
          <h2 className="mt-2 text-3xl font-bold text-text-primary">{t.education}</h2>
          <div className="mt-6 space-y-5">
            {t.educationDetails.map(([degree, institution]) => (
              <div key={degree}>
                <p className="text-sm font-semibold text-text-primary">{degree}</p>
                <p className="mt-1 text-sm leading-6 text-text-secondary">{institution}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2" aria-label={t.skills}>
            {t.availability.map((item) => (
              <span key={item} className="rounded-full border border-[#1E293B] bg-[#131922] px-3 py-1.5 text-sm font-medium text-[#CBD5E1]">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-4 flex gap-5 text-sm font-semibold">
            <Link href="/about" className="text-accent-secondary hover:text-text-primary">{t.about}</Link>
            <Link href="/education" className="text-accent-secondary hover:text-text-primary">{t.education}</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-4xl gap-6 py-14 md:grid-cols-2 sm:py-16">
        <ResumeSection />
        <ContactSection />
      </section>
    </Container>
  )
}
