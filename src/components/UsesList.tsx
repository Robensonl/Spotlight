'use client'

import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

function ToolsSection({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Section>) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function Tool({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Card as="li">
      <Card.Title as="h3">{title}</Card.Title>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

export function UsesList() {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]

  return (
    <SimpleLayout title={t.uses.title} intro={t.uses.intro}>
      <div className="space-y-20">
        <ToolsSection title={t.uses.categories.frontend}>
          <Tool title="React">
            I use React for building user interfaces with component-based architecture.
          </Tool>
          <Tool title="Next.js">
            Full-stack framework for building fast, scalable web applications with React.
          </Tool>
          <Tool title="Tailwind CSS">
            Utility-first CSS framework for rapid UI development and responsive design.
          </Tool>
          <Tool title="TypeScript">
            Superset of JavaScript that adds static typing for safer and more maintainable code.
          </Tool>
        </ToolsSection>
        <ToolsSection title={t.uses.categories.backend}>
          <Tool title="Node.js">
            JavaScript runtime for building fast and scalable server-side applications.
          </Tool>
          <Tool title="Express">
            Minimalist web framework for Node.js that makes building APIs simple and elegant.
          </Tool>
          <Tool title="MongoDB">
            NoSQL database that I use for flexible and scalable data storage.
          </Tool>
          <Tool title="PostgreSQL">
            Powerful open-source relational database for structured data management.
          </Tool>
        </ToolsSection>
        <ToolsSection title={t.uses.categories.security}>
          <Tool title="OWASP">
            Open Web Application Security Project for learning about web vulnerabilities.
          </Tool>
          <Tool title="Burp Suite">
            Professional web security testing platform for identifying vulnerabilities.
          </Tool>
          <Tool title="Snyk">
            Developer-first security tool for scanning and fixing vulnerabilities in code.
          </Tool>
        </ToolsSection>
        <ToolsSection title={t.uses.categories.tools}>
          <Tool title="VS Code">
            My favorite code editor with excellent TypeScript support and extensions.
          </Tool>
          <Tool title="Git">
            Version control system for tracking code changes and collaborating with teams.
          </Tool>
          <Tool title="Docker">
            Containerization platform for building, shipping, and running applications.
          </Tool>
          <Tool title="Postman">
            API testing and documentation tool for developing and testing APIs.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}
