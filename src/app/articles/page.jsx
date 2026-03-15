import { getAllArticles } from '@/lib/articles'
import { ArticlesList } from '@/components/ArticlesList'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Articles',
  description:
    'All of my long-form thoughts on programming, leadership, product design, and more, collected in chronological order.',
}

export default async function ArticlesIndex() {
  let articles = await getAllArticles()

  return (
    <ArticlesList articles={articles} />
  )
}
