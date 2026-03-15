'use client'

import { useLanguage } from '@/context/LanguageContext'
import { translations } from '@/lib/translations'
import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { formatDate } from '@/lib/formatDate'

function Article({ article, readMoreText }) {
  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline transition-transform duration-300 ease-out hover:-translate-x-1">
      <Card className="md:col-span-3">
        <Card.Title href={`/articles/${article.slug}`}>
          {article.title}
        </Card.Title>
        <Card.Eyebrow
          as="time"
          dateTime={article.date}
          className="md:hidden"
          decorate
        >
          {formatDate(article.date)}
        </Card.Eyebrow>
        <Card.Description>{article.description}</Card.Description>
        <Card.Cta>{readMoreText}</Card.Cta>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={article.date}
        className="mt-1 max-md:hidden"
      >
        {formatDate(article.date)}
      </Card.Eyebrow>
    </article>
  )
}

export function ArticlesList({ articles }) {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <SimpleLayout title={t.articles.title} intro={t.articles.intro}>
      <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <div className="flex max-w-3xl flex-col space-y-16">
          {articles.map((article) => (
            <Article
              key={article.slug}
              article={article}
              readMoreText={t.articles.readMore}
            />
          ))}
        </div>
      </div>
    </SimpleLayout>
  )
}
