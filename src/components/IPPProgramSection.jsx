'use client'

import { useLanguage } from '@/context/LanguageContext'

export function IPPProgramSection() {
  const { language } = useLanguage()

  const ippProgram = language === 'es' ? [
    {
      year: 'Año 1: Fundamentos',
      courses: [
        'Herramientas Computacionales',
        'Programación Básica (Python)',
        'Pensamiento Algorítmico',
        'Comunicación Efectiva',
        'Decisiones y Resoluciones Eficientes',
        'Álgebra',
        'Arquitectura de Computadores',
        'Inglés I'
      ]
    },
    {
      year: 'Año 2: Desarrollo y Bases de Datos',
      courses: [
        'Aseguramiento de Calidad',
        'Metodologías de Diseño de Software',
        'Programación de Aplicaciones Web',
        'Estadística Descriptiva',
        'Programación Orientada a Objetos (Java)',
        'Programación Móvil',
        'Base de Datos (PostgreSQL)',
        'Redes y Comunicaciones',
        'Administración de Sistemas Operativos',
        'Inglés II / III'
      ]
    },
    {
      year: 'Año 3: Ciberseguridad y Redes',
      courses: [
        'Formulación y Evaluación de Proyectos',
        'Programación de Interfaces para ERP',
        'Estadística Inferencial',
        'Internet de las Cosas (IoT)',
        'Seguridad de Redes y Periféricos',
        'Gestión de Centros de Cómputo',
        'Seguridad Preventiva',
        'Seguridad de Datos',
        'Diseño Gráfico Computacional',
        'Inglés IV',
        'Práctica Laboral'
      ]
    },
    {
      year: 'Año 4: Especialización Avanzada',
      courses: [
        'Derecho Informático ✓',
        'Auditoría Computacional ✓',
        'Taller de Hacking Ético ✓',
        'Continuidad Operacional ✓',
        '⏳ Práctica Profesional'
      ],
      current: true
    }
  ] : language === 'en' ? [
    {
      year: 'Year 1: Fundamentals',
      courses: [
        'Computational Tools',
        'Basic Programming (Python)',
        'Algorithmic Thinking',
        'Effective Communication',
        'Decision Making & Efficient Problem Solving',
        'Algebra',
        'Computer Architecture',
        'English I'
      ]
    },
    {
      year: 'Year 2: Development & Databases',
      courses: [
        'Quality Assurance',
        'Software Design Methodologies',
        'Web Application Development',
        'Descriptive Statistics',
        'Object-Oriented Programming (Java)',
        'Mobile Programming',
        'Databases (PostgreSQL)',
        'Networks & Communications',
        'Operating Systems Administration',
        'English II / III'
      ]
    },
    {
      year: 'Year 3: Cybersecurity & Networks',
      courses: [
        'Project Formulation & Evaluation',
        'ERP Interface Programming',
        'Inferential Statistics',
        'Internet of Things (IoT)',
        'Network & Peripheral Security',
        'Data Center Management',
        'Preventive Security',
        'Data Security',
        'Computational Graphic Design',
        'English IV',
        'Work Practicum'
      ]
    },
    {
      year: 'Year 4: Advanced Specialization',
      courses: [
        'IT Law ✓',
        'Computational Auditing ✓',
        'Ethical Hacking Workshop ✓',
        'Operational Continuity ✓',
        '⏳ Professional Practice'
      ],
      current: true
    }
  ] : [
    {
      year: 'Année 1: Fondamentaux',
      courses: [
        'Outils Informatiques',
        'Programmation de Base (Python)',
        'Pensée Algorithmique',
        'Communication Efficace',
        'Prise de Décision et Résolution Efficace',
        'Algèbre',
        'Architecture des Ordinateurs',
        'Anglais I'
      ]
    },
    {
      year: 'Année 2: Développement et Bases de Données',
      courses: [
        'Assurance Qualité',
        'Méthodologies de Conception Logicielle',
        'Développement d\'Applications Web',
        'Statistiques Descriptives',
        'Programmation Orientée Objet (Java)',
        'Programmation Mobile',
        'Bases de Données (PostgreSQL)',
        'Réseaux et Communications',
        'Administration des Systèmes d\'Exploitation',
        'Anglais II / III'
      ]
    },
    {
      year: 'Année 3: Cybersécurité et Réseaux',
      courses: [
        'Formulation et Évaluation de Projets',
        'Programmation d\'Interfaces ERP',
        'Statistiques Inférentielles',
        'Internet des Objets (IoT)',
        'Sécurité des Réseaux et Périphériques',
        'Gestion des Centres de Données',
        'Sécurité Préventive',
        'Sécurité des Données',
        'Conception Graphique Informatique',
        'Anglais IV',
        'Stage Professionnel'
      ]
    },
    {
      year: 'Année 4: Spécialisation Avancée',
      courses: [
        'Droit Informatique ✓',
        'Audit Informatique ✓',
        'Atelier de Hacking Éthique ✓',
        'Continuité Opérationnelle ✓',
        '⏳ Pratique Professionnelle'
      ],
      current: true
    }
  ]

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
          {language === 'es'
            ? 'Instituto Profesional Providencia (IPP)'
            : language === 'en'
            ? 'Professional Institute Providencia (IPP)'
            : 'Institut Professionnel Providencia (IPP)'}
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ippProgram.map((year, idx) => (
          <div
            key={idx}
            className={`rounded-lg border-2 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
              year.current
                ? 'border-teal-500 bg-teal-50/50 hover:shadow-teal-500/20 dark:border-teal-400 dark:bg-teal-900/20 dark:hover:shadow-teal-400/20'
                : 'border-zinc-200 hover:border-zinc-300 hover:shadow-zinc-200/60 dark:border-zinc-700 dark:hover:border-zinc-500 dark:hover:shadow-zinc-900/40'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <h4 className="text-lg font-semibold text-zinc-900 dark:text-white">
                {year.year}
              </h4>
              {year.current && (
                <span className="px-3 py-1 text-xs font-bold bg-teal-500 text-white rounded-full">
                  {language === 'es' ? 'ACTUAL' : language === 'en' ? 'CURRENT' : 'ACTUEL'}
                </span>
              )}
            </div>
            <ul className="space-y-2">
              {year.courses.map((course, i) => {
                const isPending = course.startsWith('⏳')
                return (
                  <li
                    key={i}
                    className={`text-sm flex items-start gap-2 ${
                      isPending
                        ? 'text-amber-600 dark:text-amber-400 font-semibold'
                        : 'text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <span className={`mt-1 ${isPending ? 'text-amber-500' : 'text-teal-500'}`}>
                      {isPending ? '⏳' : '▪'}
                    </span>
                    <span>{isPending ? course.slice(2) : course}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
