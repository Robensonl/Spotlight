'use client'

import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { SimpleLayout } from '@/components/SimpleLayout'

interface Tool {
  title: string
  description: string
  icon: string
  category: 'frontend' | 'backend' | 'security' | 'tools'
}

const toolsData: { [key: string]: Tool[] } = {
  frontend: [
    {
      title: 'React',
      description: 'JavaScript library for building user interfaces with component-based architecture.',
      icon: '⚛️',
      category: 'frontend',
    },
    {
      title: 'Next.js',
      description: 'Full-stack framework for building fast, scalable web applications with React.',
      icon: '▲',
      category: 'frontend',
    },
    {
      title: 'Tailwind CSS',
      description: 'Utility-first CSS framework for rapid UI development and responsive design.',
      icon: '🎨',
      category: 'frontend',
    },
    {
      title: 'TypeScript',
      description: 'Superset of JavaScript that adds static typing for safer, maintainable code.',
      icon: '📘',
      category: 'frontend',
    },
  ],
  backend: [
    {
      title: 'Node.js',
      description: 'JavaScript runtime for building fast and scalable server-side applications.',
      icon: '🟢',
      category: 'backend',
    },
    {
      title: 'Express',
      description: 'Minimalist web framework for Node.js for building simple, elegant APIs.',
      icon: '⚡',
      category: 'backend',
    },
    {
      title: 'MongoDB',
      description: 'NoSQL database for flexible and scalable data storage solutions.',
      icon: '🍃',
      category: 'backend',
    },
    {
      title: 'PostgreSQL',
      description: 'Powerful open-source relational database for structured data management.',
      icon: '🐘',
      category: 'backend',
    },
  ],
  security: [
    {
      title: 'OWASP',
      description: 'Open Web Application Security Project resources for learning web vulnerabilities.',
      icon: '🔐',
      category: 'security',
    },
    {
      title: 'Burp Suite',
      description: 'Professional web security testing platform for identifying vulnerabilities.',
      icon: '🛡️',
      category: 'security',
    },
    {
      title: 'Snyk',
      description: 'Developer-first security tool for scanning and fixing code vulnerabilities.',
      icon: '🔍',
      category: 'security',
    },
  ],
  tools: [
    {
      title: 'VS Code',
      description: 'Code editor with excellent TypeScript support and rich extension ecosystem.',
      icon: '💻',
      category: 'tools',
    },
    {
      title: 'Git',
      description: 'Version control system for tracking changes and team collaboration.',
      icon: '📦',
      category: 'tools',
    },
    {
      title: 'Docker',
      description: 'Containerization platform for building, shipping, and running applications.',
      icon: '🐳',
      category: 'tools',
    },
    {
      title: 'Postman',
      description: 'API testing and documentation tool for developing and testing APIs.',
      icon: '📬',
      category: 'tools',
    },
  ],
}

function CategorySection({
  title,
  tools,
}: {
  title: string
  tools: Tool[]
}) {
  const categoryColors = {
    frontend: 'from-blue-500/10 to-cyan-500/10 border-blue-200 dark:border-blue-800/40',
    backend: 'from-purple-500/10 to-pink-500/10 border-purple-200 dark:border-purple-800/40',
    security: 'from-red-500/10 to-orange-500/10 border-red-200 dark:border-red-800/40',
    tools: 'from-green-500/10 to-emerald-500/10 border-green-200 dark:border-green-800/40',
  }

  const categoryIcons = {
    frontend: '✨',
    backend: '⚙️',
    security: '🔒',
    tools: '🛠️',
  }

  const toolsFirstCategory = tools[0]?.category as keyof typeof categoryColors

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">{categoryIcons[toolsFirstCategory]}</span>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">{title}</h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {tools.map((tool, idx) => (
          <div
            key={idx}
            className={`group relative overflow-hidden rounded-lg border bg-gradient-to-br p-5 transition-all duration-300 hover:shadow-lg hover:border-opacity-100 ${categoryColors[toolsFirstCategory]}`}
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-5"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl flex-shrink-0">{tool.icon}</span>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white leading-tight">
                  {tool.title}
                </h3>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex-grow">
                {tool.description}
              </p>
              <div className="mt-4 pt-4 border-t border-current border-opacity-10">
                <div className="inline-block px-3 py-1 rounded-full bg-current bg-opacity-10 text-xs font-medium text-zinc-700 dark:text-zinc-300 capitalize">
                  {tool.category}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UsesList() {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]

  return (
    <SimpleLayout title={t.uses.title} intro={t.uses.intro}>
      <div className="space-y-16">
        <CategorySection
          title={t.uses.categories.frontend}
          tools={toolsData.frontend}
        />
        <CategorySection
          title={t.uses.categories.backend}
          tools={toolsData.backend}
        />
        <CategorySection
          title={t.uses.categories.security}
          tools={toolsData.security}
        />
        <CategorySection
          title={t.uses.categories.tools}
          tools={toolsData.tools}
        />
      </div>
    </SimpleLayout>
  )
}
