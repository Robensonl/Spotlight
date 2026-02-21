'use client'

import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

export function IPPProgramSection() {
  const { language } = useLanguage()

  const ippProgram = language === 'es' ? [
    {
      year: 'Año 1: Fundamentos',
      courses: [
        'Introducción a la Programación (C, Java)',
        'Matemáticas Discretas y Álgebra Lineal',
        'Fundamentos de Sistemas Operativos',
        'Lógica Digital y Arquitectura de Computadores',
        'Inglés Técnico'
      ]
    },
    {
      year: 'Año 2: Desarrollo Web y Bases de Datos',
      courses: [
        'Programación Web (HTML, CSS, JavaScript)',
        'Bases de Datos Relacionales (SQL)',
        'Aplicaciones Empresariales',
        'Redes de Computadores I',
        'Introducción a la Ciberseguridad'
      ]
    },
    {
      year: 'Año 3: Ciberseguridad Especializado',
      courses: [
        'Criptografía y Protocolos de Seguridad',
        'Análisis de Vulnerabilidades',
        'Seguridad en Aplicaciones Web',
        'Redes de Computadores II',
        'Auditoría y Cumplimiento Normativo'
      ]
    },
    {
      year: 'Año 4: Especialización Avanzada',
      courses: [
        'Hacking Ético y Penetration Testing',
        'Respuesta a Incidentes',
        'Seguridad en Cloud Computing',
        'Proyecto de Tesis en Ciberseguridad',
        'Práctica Profesional Supervisada'
      ],
      current: true
    }
  ] : language === 'en' ? [
    {
      year: 'Year 1: Fundamentals',
      courses: [
        'Introduction to Programming (C, Java)',
        'Discrete Mathematics and Linear Algebra',
        'Operating Systems Fundamentals',
        'Digital Logic and Computer Architecture',
        'Technical English'
      ]
    },
    {
      year: 'Year 2: Web Development and Databases',
      courses: [
        'Web Programming (HTML, CSS, JavaScript)',
        'Relational Databases (SQL)',
        'Enterprise Applications',
        'Computer Networks I',
        'Introduction to Cybersecurity'
      ]
    },
    {
      year: 'Year 3: Specialized Cybersecurity',
      courses: [
        'Cryptography and Security Protocols',
        'Vulnerability Analysis',
        'Web Application Security',
        'Computer Networks II',
        'Audit and Compliance'
      ]
    },
    {
      year: 'Year 4: Advanced Specialization',
      courses: [
        'Ethical Hacking and Penetration Testing',
        'Incident Response',
        'Cloud Security',
        'Cybersecurity Thesis Project',
        'Supervised Professional Practice'
      ],
      current: true
    }
  ] : [
    {
      year: 'Année 1: Fondamentaux',
      courses: [
        'Introduction à la Programmation (C, Java)',
        'Mathématiques Discrètes et Algèbre Linéaire',
        'Fondamentaux des Systèmes d\'Exploitation',
        'Logique Numérique et Architecture Informatique',
        'Anglais Technique'
      ]
    },
    {
      year: 'Année 2: Développement Web et Bases de Données',
      courses: [
        'Programmation Web (HTML, CSS, JavaScript)',
        'Bases de Données Relationnelles (SQL)',
        'Applications Entreprises',
        'Réseaux Informatiques I',
        'Introduction à la Cybersécurité'
      ]
    },
    {
      year: 'Année 3: Cybersécurité Spécialisée',
      courses: [
        'Cryptographie et Protocoles de Sécurité',
        'Analyse des Vulnérabilités',
        'Sécurité des Applications Web',
        'Réseaux Informatiques II',
        'Audit et Conformité'
      ]
    },
    {
      year: 'Année 4: Spécialisation Avancée',
      courses: [
        'Piratage Éthique et Test de Pénétration',
        'Réponse aux Incidents',
        'Sécurité du Cloud Computing',
        'Projet de Thèse en Cybersécurité',
        'Stage Professionnel Supervisé'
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
            className={`rounded-lg border-2 p-6 transition ${
              year.current
                ? 'border-teal-500 bg-teal-50/50 dark:border-teal-400 dark:bg-teal-900/20'
                : 'border-zinc-200 dark:border-zinc-700'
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
              {year.courses.map((course, i) => (
                <li
                  key={i}
                  className="text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2"
                >
                  <span className="text-teal-500 mt-1">▪</span>
                  <span>{course}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
