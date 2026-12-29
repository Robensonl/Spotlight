'use client'

import { Container } from '@/components/Container'
import { IPPProgramSection } from '@/components/IPPProgramSection'
import { TripleTenSection } from '@/components/TripleTenSection'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

const ippValidatorUrl = 'https://portaladministrativo.ipp.cl/validator'
const verificationCodes = {
  professionalDegree: '12249014-062b-483b-a784-bd2d57024fa6',
  aiCourse: '51c83b22-c467-4756-bc22-46617fd61cd4',
}

const content = {
  en: {
    credentials: 'Credentials',
    certificationTitle: 'Certifications',
    verifiedBy: 'Verify with IPP',
    verificationCode: 'Verification code',
    certifications: [
      {
        title: 'Computer Engineer — Cybersecurity Specialization (Professional Degree)',
        institution: 'Instituto Profesional Providencia (IPP), Chile',
        detail: 'Awarded with Highest Distinction · Registry No. 2025011117 (September 15, 2026)',
        verificationCode: verificationCodes.professionalDegree,
      },
      {
        title: 'Full-Stack Web Developer (Certificate of Completion)',
        institution: 'TripleTen',
        detail: 'Intensive program (March 2025 – February 2026 · 860 practical hours) · ID: 202601WDES0002186',
      },
      {
        title: 'Professional Development Course in Artificial Intelligence',
        institution: 'Instituto Profesional Providencia (IPP) by Social Learning',
        detail: '120 hours · Issued August 14, 2025',
        verificationCode: verificationCodes.aiCourse,
      },
    ],
    securityPlus: 'CompTIA Security+',
    securityPlusStatus: 'In preparation — not yet obtained',
    languagesTitle: 'Languages',
    languages: ['English · Professional working proficiency', 'French · Native', 'Spanish · Advanced', 'Haitian Creole · Native'],
  },
  es: {
    credentials: 'Credenciales',
    certificationTitle: 'Certificaciones',
    verifiedBy: 'Verificar en IPP',
    verificationCode: 'Código de verificación',
    certifications: [
      {
        title: 'Ingeniero en Informática — Mención Ciberseguridad (Título Profesional)',
        institution: 'Instituto Profesional Providencia (IPP), Chile',
        detail: 'Aprobado con Distinción Máxima · Registro N.º 2025011117 (15 de septiembre de 2026)',
        verificationCode: verificationCodes.professionalDegree,
      },
      {
        title: 'Desarrollador Web Full Stack (Certificado de Finalización)',
        institution: 'TripleTen',
        detail: 'Programa intensivo (marzo de 2025 – febrero de 2026 · 860 horas prácticas) · ID: 202601WDES0002186',
      },
      {
        title: 'Curso de Actualización Profesional en Inteligencia Artificial',
        institution: 'Instituto Profesional Providencia (IPP) by Social Learning',
        detail: '120 horas · Emitido el 14 de agosto de 2025',
        verificationCode: verificationCodes.aiCourse,
      },
    ],
    securityPlus: 'CompTIA Security+',
    securityPlusStatus: 'En preparación — no obtenida',
    languagesTitle: 'Idiomas',
    languages: ['Inglés · Competencia profesional', 'Francés · Nativo', 'Español · Avanzado', 'Criollo haitiano · Nativo'],
  },
  fr: {
    credentials: 'Diplômes',
    certificationTitle: 'Certifications',
    verifiedBy: 'Vérifier auprès de l’IPP',
    verificationCode: 'Code de vérification',
    certifications: [
      {
        title: 'Ingénieur en informatique — Spécialisation en cybersécurité (titre professionnel)',
        institution: 'Instituto Profesional Providencia (IPP), Chili',
        detail: 'Obtenu avec Distinction maximale · Registre nº 2025011117 (15 septembre 2026)',
        verificationCode: verificationCodes.professionalDegree,
      },
      {
        title: 'Développeur Web Full Stack (certificat de réussite)',
        institution: 'TripleTen',
        detail: 'Programme intensif (mars 2025 – février 2026 · 860 heures pratiques) · ID : 202601WDES0002186',
      },
      {
        title: 'Cours de perfectionnement professionnel en intelligence artificielle',
        institution: 'Instituto Profesional Providencia (IPP) par Social Learning',
        detail: '120 heures · Délivré le 14 août 2025',
        verificationCode: verificationCodes.aiCourse,
      },
    ],
    securityPlus: 'CompTIA Security+',
    securityPlusStatus: 'En préparation — non obtenue',
    languagesTitle: 'Langues',
    languages: ['Anglais · Niveau professionnel', 'Français · Natif', 'Espagnol · Avancé', 'Créole haïtien · Natif'],
  },
  ht: {
    credentials: 'Kalifikasyon',
    certificationTitle: 'Sètifikasyon',
    verifiedBy: 'Verifye nan IPP',
    verificationCode: 'Kòd verifikasyon',
    certifications: [
      {
        title: 'Enjenyè enfòmatik — Espesyalizasyon nan sibèsekirite (Diplòm pwofesyonèl)',
        institution: 'Instituto Profesional Providencia (IPP), Chili',
        detail: 'Jwenn ak Distinction Maksimòm · Nimewo rejis 2025011117 (15 septanm 2026)',
        verificationCode: verificationCodes.professionalDegree,
      },
      {
        title: 'Devlopè Web Full Stack (Sètifika Fòmasyon)',
        institution: 'TripleTen',
        detail: 'Pwogram entansif (mas 2025 – fevriye 2026 · 860 èdtan pratik) · ID: 202601WDES0002186',
      },
      {
        title: 'Kou Pèfeksyònman Pwofesyonèl nan Entèlijans Atifisyèl',
        institution: 'Instituto Profesional Providencia (IPP) pa Social Learning',
        detail: '120 èdtan · Emèt 14 out 2025',
        verificationCode: verificationCodes.aiCourse,
      },
    ],
    securityPlus: 'CompTIA Security+',
    securityPlusStatus: 'An preparasyon — poko jwenn',
    languagesTitle: 'Lang',
    languages: ['Angle · Nivo pwofesyonèl', 'Franse · Natif', 'Panyòl · Avanse', 'Kreyòl Ayisyen · Natif'],
  },
}

export function EducationContent() {
  const { language } = useLanguage()
  const t = translations[language]
  const copy = content[language] || content.en

  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-secondary">
          {copy.credentials}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          {t.education.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#CBD5E1] md:text-lg">
          {t.education.intro}
        </p>
      </header>

      <div className="mt-16 space-y-16 sm:mt-20">
        <IPPProgramSection />
        <TripleTenSection />
      </div>

      <section className="mt-16 grid gap-6 sm:mt-20 md:grid-cols-2">
        <article className="rounded-2xl border border-border-subtle bg-bg-card p-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-secondary">
            {copy.certificationTitle}
          </p>
          <ul className="mt-5 space-y-5">
            {copy.certifications.map((certification) => (
              <li
                key={certification.title}
                className="border-b border-[#1E293B] pb-5 last:border-0 last:pb-0"
              >
                <h2 className="text-base font-semibold leading-6 text-text-primary">
                  {certification.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#22D3EE]">
                  {certification.institution}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#CBD5E1]">
                  {certification.detail}
                </p>
                {certification.verificationCode && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <p className="text-sm text-[#94A3B8]">
                      {copy.verificationCode}:{' '}
                      <code className="break-all font-mono text-[#CBD5E1]">
                        {certification.verificationCode}
                      </code>
                    </p>
                    <a
                      href={ippValidatorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-11 inline-flex items-center text-sm font-semibold text-accent-secondary underline decoration-accent-secondary/40 underline-offset-4 hover:text-[#22D3EE]"
                    >
                      {copy.verifiedBy}
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-xl border border-dashed border-[#1E293B] bg-[#0F172A] p-4">
            <h2 className="text-base font-semibold text-text-primary">
              {copy.securityPlus}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#CBD5E1]">
              {copy.securityPlusStatus}
            </p>
          </div>
        </article>
        <article className="rounded-2xl border border-border-subtle bg-bg-card p-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-secondary">
            {copy.languagesTitle}
          </p>
          <ul className="mt-4 space-y-3">
            {copy.languages.map((languageName) => (
              <li key={languageName} className="flex items-center gap-3 text-base text-[#CBD5E1]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#06B6D4]" />
                {languageName}
              </li>
            ))}
          </ul>
        </article>
      </section>
    </Container>
  )
}
