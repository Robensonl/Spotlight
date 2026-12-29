import { Feed } from 'feed'
import { getAllArticles } from '@/lib/articles'

export const dynamic = 'force-dynamic'

export async function GET() {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!configuredSiteUrl) {
    throw Error('Missing NEXT_PUBLIC_SITE_URL environment variable')
  }

  const siteUrl = new URL(configuredSiteUrl)
  if (process.env.NODE_ENV === 'production' && siteUrl.protocol !== 'https:') {
    throw Error('NEXT_PUBLIC_SITE_URL must use HTTPS in production')
  }

  const siteOrigin = siteUrl.origin
  const author = {
    name: 'Robenson Louissaint',
    email: 'robenson.louissaint.dev@gmail.com',
  }

  const feed = new Feed({
    title: author.name,
    description: 'Articles about software development and cybersecurity.',
    author,
    id: siteOrigin,
    link: siteOrigin,
    image: `${siteOrigin}/favicon.svg`,
    favicon: `${siteOrigin}/favicon.svg`,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    feedLinks: {
      rss2: `${siteOrigin}/feed.xml`,
    },
  })

  const articles = await getAllArticles()
  for (const article of articles) {
    const publicUrl = `${siteOrigin}/articles/${article.slug}`
    feed.addItem({
      title: article.title,
      id: publicUrl,
      link: publicUrl,
      content: article.description,
      author: [author],
      contributor: [author],
      date: new Date(article.date),
    })
  }

  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml',
      'cache-control': 's-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
