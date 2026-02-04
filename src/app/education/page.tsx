import { type Metadata } from 'next'
import { EducationContent } from '@/components/EducationContent'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Educación y Formación',
  description: 'Mi carrera académica y experiencia profesional en Ciberseguridad e Ingeniería Informática.',
}

export default function Education() {
  return <EducationContent />
}
