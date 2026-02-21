'use client'

import { useLanguage } from '@/context/LanguageContext'

export function TripleTenSection() {
  const { language } = useLanguage()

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
    { title: 'Module 3: React Fundamentals', duration: '3 semaines', topics: ['Composants', 'Hooks', 'Gestion État', 'Routage'] },
    { title: 'Module 4: Backend avec Node.js', duration: '3 semaines', topics: ['Express.js', 'Middleware', 'Authentification', 'Autorisation'] },
    { title: 'Module 5: Bases de Données', duration: '2 semaines', topics: ['MongoDB', 'Mongoose', 'SQL Basics', 'Optimisation Requêtes'] },
    { title: 'Module 6: Projet Full-Stack', duration: '3 semaines', topics: ['Architecture App', 'Déploiement', 'Tests', 'Bonnes Pratiques'] }
  ]

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
        {language === 'es'
          ? 'TripleTen - Bootcamp de Ingeniería de Software'
          : language === 'en'
          ? 'TripleTen - Software Engineering Bootcamp'
          : 'TripleTen - Bootcamp d\'Ingénierie Logicielle'}
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {tripleTenModules.map((module, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 p-4 hover:border-blue-400 dark:hover:border-blue-500 transition"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-teal-600 dark:text-teal-400">
                {module.title}
              </h4>
              <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {module.duration}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {module.topics.map((topic, i) => (
                <span
                  key={i}
                  className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
