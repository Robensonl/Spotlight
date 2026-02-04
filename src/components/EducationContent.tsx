'use client'

import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { SimpleLayout } from '@/components/SimpleLayout'

export function EducationContent() {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]

  // IPP Programs by year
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
      ],
      current: true
    },
    {
      year: 'Año 4: Especialización Avanzada',
      courses: [
        'Hacking Ético y Penetration Testing',
        'Respuesta a Incidentes',
        'Seguridad en Cloud Computing',
        'Proyecto de Tesis en Ciberseguridad',
        'Práctica Profesional Supervisada'
      ]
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
      ],
      current: true
    },
    {
      year: 'Year 4: Advanced Specialization',
      courses: [
        'Ethical Hacking and Penetration Testing',
        'Incident Response',
        'Cloud Security',
        'Cybersecurity Thesis Project',
        'Supervised Professional Practice'
      ]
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
      ],
      current: true
    },
    {
      year: 'Année 4: Spécialisation Avancée',
      courses: [
        'Piratage Éthique et Test de Pénétration',
        'Réponse aux Incidents',
        'Sécurité du Cloud Computing',
        'Projet de Thèse en Cybersécurité',
        'Stage Professionnel Supervisé'
      ]
    }
  ]

  // TripleTen Bootcamp modules
  const tripleTenModules = language === 'es' ? [
    { title: 'Módulo 1: Fundamentos de Web', duration: '2 semanas', topics: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox y Grid'] },
    { title: 'Módulo 2: JavaScript Avanzado', duration: '3 semanas', topics: ['ES6+', 'DOM Manipulation', 'Async/Await', 'APIs REST'] },
    { title: 'Módulo 3: React Fundamentals', duration: '3 semanas', topics: ['Components', 'Hooks', 'State Management', 'Routing'] },
    { title: 'Módulo 4: Backend con Node.js', duration: '3 semanas', topics: ['Express.js', 'Middleware', 'Autenticación', 'Autorización'] },
    { title: 'Módulo 5: Bases de Datos', duration: '2 semanas', topics: ['MongoDB', 'Mongoose', 'SQL Basics', 'Query Optimization'] },
    { title: 'Módulo 6: Proyecto Full-Stack', duration: '3 semanas', topics: ['Arquitectura de App', 'Deployment', 'Testing', 'Best Practices'] }
  ] : language === 'en' ? [
    { title: 'Module 1: Web Fundamentals', duration: '2 weeks', topics: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox and Grid'] },
    { title: 'Module 2: Advanced JavaScript', duration: '3 weeks', topics: ['ES6+', 'DOM Manipulation', 'Async/Await', 'REST APIs'] },
    { title: 'Module 3: React Fundamentals', duration: '3 weeks', topics: ['Components', 'Hooks', 'State Management', 'Routing'] },
    { title: 'Module 4: Backend with Node.js', duration: '3 weeks', topics: ['Express.js', 'Middleware', 'Authentication', 'Authorization'] },
    { title: 'Module 5: Databases', duration: '2 weeks', topics: ['MongoDB', 'Mongoose', 'SQL Basics', 'Query Optimization'] },
    { title: 'Module 6: Full-Stack Project', duration: '3 weeks', topics: ['App Architecture', 'Deployment', 'Testing', 'Best Practices'] }
  ] : [
    { title: 'Module 1: Fondamentaux Web', duration: '2 semaines', topics: ['HTML5', 'CSS3', 'Design Responsive', 'Flexbox et Grid'] },
    { title: 'Module 2: JavaScript Avancé', duration: '3 semaines', topics: ['ES6+', 'Manipulation DOM', 'Async/Await', 'APIs REST'] },
    { title: 'Module 3: Fondamentaux React', duration: '3 semaines', topics: ['Composants', 'Hooks', 'Gestion d\'État', 'Routage'] },
    { title: 'Module 4: Backend avec Node.js', duration: '3 semaines', topics: ['Express.js', 'Middleware', 'Authentification', 'Autorisation'] },
    { title: 'Module 5: Bases de Données', duration: '2 semaines', topics: ['MongoDB', 'Mongoose', 'Bases SQL', 'Optimisation Requêtes'] },
    { title: 'Module 6: Projet Full-Stack', duration: '3 semaines', topics: ['Archit. Appli', 'Déploiement', 'Tests', 'Meilleures Pratiques'] }
  ]

  const labels = {
    es: {
      ipp: 'Instituto Profesional Providencia (IPP)',
      ippDesc: 'Programa de 4 años en Ingeniería en Informática con Mención en Ciberseguridad',
      ippStatus: 'En progreso - Año 3 de 4',
      coursework: 'Plan de Estudios',
      tripleTen: 'TripleTen - Bootcamp Software Engineering',
      tripleTenDesc: 'Bootcamp intensivo de 8 meses en desarrollo full-stack',
      tripleTenStatus: 'Completado - Septiembre 2024',
      modules: 'Módulos del Bootcamp',
      skills: 'Habilidades Adquiridas',
      frontend: 'Frontend',
      backend: 'Backend',
      security: 'Ciberseguridad',
      tools: 'Herramientas',
      current: 'ACTUAL'
    },
    en: {
      ipp: 'Instituto Profesional Providencia (IPP)',
      ippDesc: '4-year degree in Computer Engineering with Cybersecurity Specialization',
      ippStatus: 'In Progress - Year 3 of 4',
      coursework: 'Curriculum',
      tripleTen: 'TripleTen - Software Engineering Bootcamp',
      tripleTenDesc: '8-month intensive bootcamp in full-stack development',
      tripleTenStatus: 'Completed - September 2024',
      modules: 'Bootcamp Modules',
      skills: 'Acquired Skills',
      frontend: 'Frontend',
      backend: 'Backend',
      security: 'Cybersecurity',
      tools: 'Tools',
      current: 'CURRENT'
    },
    fr: {
      ipp: 'Instituto Profesional Providencia (IPP)',
      ippDesc: 'Licence de 4 ans en Ingénierie Informatique avec Spécialisation en Cybersécurité',
      ippStatus: 'En cours - Année 3 sur 4',
      coursework: 'Cursus',
      tripleTen: 'TripleTen - Bootcamp Software Engineering',
      tripleTenDesc: 'Bootcamp intensif de 8 mois en développement full-stack',
      tripleTenStatus: 'Complété - Septembre 2024',
      modules: 'Modules du Bootcamp',
      skills: 'Compétences Acquises',
      frontend: 'Frontend',
      backend: 'Backend',
      security: 'Cybersécurité',
      tools: 'Outils',
      current: 'ACTUEL'
    }
  }

  const currentLabels = labels[language as keyof typeof labels]

  return (
    <SimpleLayout
      title={t.education.title}
      intro={t.education.intro}
    >
      <div className="space-y-16">
        {/* IPP Program */}
        <div className="space-y-6">
          <div className="border-l-4 border-teal-500 pl-6">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {currentLabels.ipp}
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {currentLabels.ippDesc}
            </p>
            <p className="mt-2 inline-block rounded-full bg-teal-100 px-4 py-1 text-sm font-semibold text-teal-900 dark:bg-teal-900/30 dark:text-teal-400">
              {currentLabels.ippStatus}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {currentLabels.coursework}
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {ippProgram.map((year, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border p-5 transition ${
                    year.current
                      ? 'border-teal-500 bg-teal-50/50 dark:border-teal-500/50 dark:bg-teal-900/10'
                      : 'border-zinc-200 dark:border-zinc-700/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {year.year}
                    </h4>
                    {year.current && (
                      <span className="text-xs font-bold text-teal-600 dark:text-teal-400">
                        {currentLabels.current}
                      </span>
                    )}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {year.courses.map((course, i) => (
                      <li key={i} className="flex items-start text-sm text-zinc-600 dark:text-zinc-400">
                        <span className="mr-3 text-teal-500">▸</span>
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TripleTen Bootcamp */}
        <div className="space-y-6">
          <div className="border-l-4 border-blue-500 pl-6">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {currentLabels.tripleTen}
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {currentLabels.tripleTenDesc}
            </p>
            <p className="mt-2 inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-900 dark:bg-blue-900/30 dark:text-blue-400">
              {currentLabels.tripleTenStatus}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {currentLabels.modules}
            </h3>
            <div className="space-y-4">
              {tripleTenModules.map((module, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-zinc-200 p-5 hover:border-blue-400 transition dark:border-zinc-700/40 dark:hover:border-blue-500/50"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">
                      {module.title}
                    </h4>
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {module.duration}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {module.topics.map((topic, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-900 dark:bg-blue-900/30 dark:text-blue-400"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Summary */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {currentLabels.skills}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <SkillCategory
              title={currentLabels.frontend}
              skills={['React', 'JavaScript/TypeScript', 'HTML5/CSS3', 'Responsive Design', 'Tailwind CSS']}
            />
            <SkillCategory
              title={currentLabels.backend}
              skills={['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'RESTful APIs']}
            />
            <SkillCategory
              title={currentLabels.security}
              skills={['OWASP Top 10', 'Penetration Testing', 'Cryptography', 'Security Best Practices', 'Web App Security']}
            />
            <SkillCategory
              title={currentLabels.tools}
              skills={['Git/GitHub', 'Docker', 'VS Code', 'Postman', 'Linux Command Line']}
            />
          </div>
        </div>
      </div>
    </SimpleLayout>
  )
}

function SkillCategory({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div className="rounded-lg border border-zinc-200 p-6 dark:border-zinc-700/40">
      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
