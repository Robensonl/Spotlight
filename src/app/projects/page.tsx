import { type Metadata } from 'next'
import { ProjectsList } from '@/components/ProjectsList'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Algunos de los proyectos destacados en los que he trabajado.',
}

export default function Projects() {
  return <ProjectsList />
}
