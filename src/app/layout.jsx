import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

export const metadata = {
  title: {
    template: '%s - Robenson Louissaint',
    default:
      'Robenson Louissaint - Ingeniero en Informática Mención Ciberseguridad',
  },
  description:
    'Soy Robenson Louissaint, estudiante de Ingeniería en Informática Mención Ciberseguridad en IPP. He completado el Software Engineering Program de TripleTen. Desarrollo web full-stack con enfoque en seguridad de aplicaciones.',
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
