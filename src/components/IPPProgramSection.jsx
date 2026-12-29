'use client'

import { useLanguage } from '@/context/LanguageContext'

export function IPPProgramSection() {
  const { language } = useLanguage()

  const content = {
    es: {
      title: 'Instituto Profesional Providencia (IPP)',
      degree: 'Ingeniería en Informática Mención Ciberseguridad',
      period: 'Julio 2022 - 2026',
      status: 'Titulado con Distinción Máxima (2026)',
      description: 'Programa de 4 años enfocado en desarrollo de software y especialización en ciberseguridad, incluyendo seguridad de redes, hacking ético y auditoría informática.',
      specialtiesTitle: '🔐 Especialidades',
      specialties: [
        { category: 'Ciberseguridad', keywords: 'Seguridad de Redes · Hacking Ético · Auditoría Computacional · Seguridad Preventiva · Continuidad Operacional' },
        { category: 'Programación', keywords: 'POO · Aplicaciones Web · Programación Móvil · Diseño Gráfico' },
        { category: 'Infraestructura', keywords: 'Arquitectura de Computadores · Administración de Sistemas · Redes y Comunicaciones · Base de Datos' },
        { category: 'Gestión', keywords: 'Aseguramiento de Calidad · Estadística · Formulación de Proyectos · Gestión de Centros' },
      ],
    },
    en: {
      title: 'Professional Institute Providencia (IPP)',
      degree: 'Computer Engineering - Cybersecurity Specialization',
      period: 'July 2022 - 2026',
      status: 'Graduated with Highest Distinction (2026)',
      description: '4-year program focused on software development and cybersecurity specialization, including network security, ethical hacking, and IT auditing.',
      specialtiesTitle: '🔐 IPP Specialties',
      specialties: [
        { category: 'Cybersecurity', keywords: 'Network Security · Ethical Hacking · Computational Auditing · Preventive Security · Operational Continuity' },
        { category: 'Programming', keywords: 'OOP · Web Applications · Mobile Programming · Graphic Design' },
        { category: 'Infrastructure', keywords: 'Computer Architecture · Systems Administration · Networks & Communications · Databases' },
        { category: 'Management', keywords: 'Quality Assurance · Statistics · Project Formulation · Data Center Management' },
      ],
    },
    fr: {
      title: 'Institut Professionnel Providencia (IPP)',
      degree: 'Ingénierie Informatique - Spécialisation Cybersécurité',
      period: 'Juillet 2022 - 2026',
      status: 'Diplômé avec Distinction maximale (2026)',
      description: 'Programme de 4 ans axé sur le développement logiciel et la spécialisation en cybersécurité, incluant la sécurité des réseaux, le hacking éthique et l\'audit informatique.',
      specialtiesTitle: '🔐 Spécialités',
      specialties: [
        { category: 'Cybersécurité', keywords: 'Sécurité des Réseaux · Hacking Éthique · Audit Informatique · Sécurité Préventive · Continuité Opérationnelle' },
        { category: 'Programmation', keywords: 'POO · Applications Web · Programmation Mobile · Conception Graphique' },
        { category: 'Infrastructure', keywords: 'Architecture des Ordinateurs · Administration des Systèmes · Réseaux et Communications · Base de Données' },
        { category: 'Gestion', keywords: 'Assurance Qualité · Statistiques · Formulation de Projets · Gestion des Centres de Données' },
      ],
    },
    ht: {
      title: 'Instituto Profesional Providencia (IPP)',
      degree: 'Jeni Enfòmatik — Espesyalizasyon Sibèsekirite',
      period: 'Jiyè 2022 - 2026',
      status: 'Diplome ak Distinction Maksimòm (2026)',
      description: 'Pwogram kat ane nan devlopman lojisyèl ak sibèsekirite, tankou sekirite rezo, pirataj etik ak odit enfòmatik.',
      specialtiesTitle: '🔐 Espesyalite yo',
      specialties: [
        { category: 'Sibèsekirite', keywords: 'Sekirite Rezo · Pirataj Etik · Odit Enfòmatik · Sekirite Prevansyon · Kontinite Operasyon' },
        { category: 'Pwogramasyon', keywords: 'POO · Aplikasyon Web · Pwogramasyon Mobil · Konsepsyon Grafik' },
        { category: 'Enfrastrikti', keywords: 'Achitekti Òdinatè · Administrasyon Sistèm · Rezo ak Kominikasyon · Baz Done' },
        { category: 'Jesyon', keywords: 'Asirans Kalite · Estatistik · Fòmasyon Pwojè · Jesyon Sant Done' },
      ],
    },
  }

  const t = content[language] || content.es

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/50 p-8 shadow-sm backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 dark:border-zinc-700/50 dark:bg-zinc-900/50 dark:hover:shadow-teal-400/10">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/5 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
            {t.title}
          </h3>
          <p className="text-lg font-semibold text-[#06B6D4]">
            {t.degree}
          </p>
          <p className="text-base text-[#94A3B8]">
            {t.period}
          </p>
        </div>
        <span className="inline-flex items-center self-start rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-1.5 text-sm font-bold text-white shadow-md shadow-teal-500/20">
          {t.status}
        </span>
      </div>
      
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
        {t.description}
      </p>

      <div className="mt-6 rounded-xl border border-zinc-100 bg-zinc-50/50 p-5 dark:border-zinc-700/40 dark:bg-zinc-800/40">
        <h4 className="text-base font-semibold text-[#F8FAFC]">
          {t.specialtiesTitle}
        </h4>
        <div className="mt-3 space-y-2.5">
          {t.specialties.map((specialty, idx) => (
            <div key={idx} className="flex flex-col gap-1 text-base sm:flex-row sm:gap-2">
              <span className="min-w-fit font-semibold text-teal-600 dark:text-teal-400">
                {specialty.category}:
              </span>
              <span className="min-w-0 max-w-3xl text-[#CBD5E1]">
                {specialty.keywords}
              </span>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  )
}
