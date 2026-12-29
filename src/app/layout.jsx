import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
const metadataBase = siteUrl ? new URL(siteUrl) : undefined

export const metadata = {
  metadataBase,
  title: {
    template: '%s - Robenson Louissaint',
    default:
      'Robenson Louissaint | Full-Stack Developer and Cybersecurity',
  },
  description:
    'Robenson Louissaint is a Montréal-based junior full-stack developer with a computer engineering degree specializing in cybersecurity.',
  alternates: metadataBase
    ? {
        types: {
          'application/rss+xml': new URL('/feed.xml', metadataBase).toString(),
        },
      }
    : undefined,
  openGraph: {
    title: 'Robenson Louissaint | Full-Stack Developer and Cybersecurity',
    description:
      'Robenson Louissaint is a Montréal-based software developer focused on secure full-stack applications and cybersecurity.',
    siteName: 'Robenson Louissaint',
    type: 'website',
    locale: 'en_CA',
    ...(metadataBase ? { url: metadataBase.toString() } : {}),
  },
  twitter: {
    card: 'summary',
    title: 'Robenson Louissaint | Full-Stack Developer and Cybersecurity',
    description:
      'Secure full-stack development, application security, and cybersecurity projects.',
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
      <body className="flex h-full bg-bg-primary">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
