'use client'

import { Container } from '@/components/Container'
import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'

const categories = {
  software: {
    icon: '</>',
    items: ['JavaScript (ES6+)', 'Java', 'Python', 'HTML5', 'CSS3', 'React', 'Vite', 'Node.js', 'Express.js'],
  },
  cybersecurity: {
    icon: '⌁',
    items: ['Nmap', 'Kali Linux', 'Burp Suite', 'Wireshark', 'OWASP ZAP', 'Metasploit', 'SQLmap', 'Nikto', 'THC Hydra', 'Postman'],
  },
  devsecops: {
    icon: '◫',
    items: ['Docker', 'Nginx', 'Google Cloud', 'Git'],
  },
  databases: {
    icon: '≋',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL'],
  },
}

const categoryCopy = {
  en: {
    software: { title: 'Software Development', summary: 'Core languages and frameworks for building practical full-stack applications.' },
    cybersecurity: {
      title: 'Cybersecurity — Practiced Tools & Expertise',
      summary: 'Network reconnaissance, web and REST API penetration testing, authentication and authorization analysis, Wireshark traffic analysis, OWASP ZAP dynamic testing, backend security auditing and mobile application security testing.',
    },
    devsecops: {
      title: 'DevSecOps, Cloud & Infrastructure',
      summary: 'Current focus: REST API hardening, JWT and bcrypt, OWASP-aligned secure development, CI/CD security and Cloud Security.',
    },
    databases: { title: 'Databases', summary: 'Document and relational data models for web applications and backend services.' },
  },
  es: {
    software: { title: 'Desarrollo de Software', summary: 'Lenguajes y frameworks principales para crear aplicaciones full stack prácticas.' },
    cybersecurity: {
      title: 'Ciberseguridad — Herramientas y experiencia práctica',
      summary: 'Reconocimiento de red, pruebas de intrusión web y API REST, análisis de autenticación y autorización, análisis de tráfico con Wireshark, pruebas dinámicas con OWASP ZAP, auditoría backend y seguridad de aplicaciones móviles.',
    },
    devsecops: {
      title: 'DevSecOps, Cloud e Infraestructura',
      summary: 'Foco actual: endurecimiento de API REST, JWT y bcrypt, desarrollo seguro según OWASP, seguridad CI/CD y seguridad en la nube.',
    },
    databases: { title: 'Bases de datos', summary: 'Modelos de datos documentales y relacionales para aplicaciones web y servicios backend.' },
  },
  fr: {
    software: { title: 'Développement logiciel', summary: 'Langages et frameworks essentiels pour créer des applications Full Stack pratiques.' },
    cybersecurity: {
      title: 'Cybersécurité — Outils pratiqués & Expertise',
      summary: 'Reconnaissance réseau, tests d’intrusion Web et API REST, analyse de l’authentification et des autorisations, analyse du trafic Wireshark, tests dynamiques OWASP ZAP, audit backend et sécurité des applications mobiles.',
    },
    devsecops: {
      title: 'DevSecOps, Cloud & Infrastructure',
      summary: 'Focal actuel : durcissement d’API REST, JWT et bcrypt, développement sécurisé OWASP, sécurité CI/CD et sécurité cloud.',
    },
    databases: { title: 'Bases de données', summary: 'Modèles de données documentaires et relationnels pour les applications web et les services backend.' },
  },
  ht: {
    software: { title: 'Devlopman Lojisyèl', summary: 'Langaj ak framework prensipal pou konstwi aplikasyon full stack pratik.' },
    cybersecurity: {
      title: 'Sibèsekirite — Zouti ak Ekseptyiz Pratike',
      summary: 'Rekonesans rezo, tès entrizyon Web ak API REST, analiz otantifikasyon ak otorizasyon, analiz trafik Wireshark, tès dinamik OWASP ZAP, odit backend ak sekirite aplikasyon mobil.',
    },
    devsecops: {
      title: 'DevSecOps, Cloud ak Enfrastrikti',
      summary: 'Fokis aktyèl: fè API REST pi solid, JWT ak bcrypt, devlopman an sekirite OWASP, sekirite CI/CD ak sekirite cloud.',
    },
    databases: { title: 'Baz Done', summary: 'Modèl done dokiman ak relasyon pou aplikasyon web ak sèvis backend.' },
  },
}

export function UsesList() {
  const { language } = useLanguage()
  const t = translations[language]
  const copy = categoryCopy[language] || categoryCopy.en

  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-secondary">
          Stack / 04
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          {t.uses.title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#CBD5E1] md:text-lg">
          {t.uses.intro}
        </p>
      </header>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {Object.entries(categories).map(([key, category], index) => {
          const localized = copy[key]
          return (
            <section
              key={key}
              className="rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-secondary/60"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-bg-primary font-mono text-sm font-bold text-accent-primary">
                  {category.icon}
                </span>
                <div>
                  <p className="font-mono text-xs text-accent-secondary">0{index + 1}</p>
                  <h2 className="mt-1 text-xl font-semibold text-text-primary">
                    {localized.title}
                  </h2>
                </div>
              </div>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">
                {localized.summary}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[#1E293B] bg-[#0F172A] px-3 py-1.5 text-sm font-medium text-[#F8FAFC] transition hover:border-[#06B6D4]/50"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </Container>
  )
}
