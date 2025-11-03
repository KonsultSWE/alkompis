import { Metadata } from 'next'

interface Article {
  id: number
  slug: string
  title: string
  description?: string
  content: string
  image: string
  category: string
  author: string
  date: string
  views: number
}

export function generateArticleMetadata(article: Article): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alkompis.se'
  const articleUrl = `${siteUrl}/article/${article.slug}`
  const description = article.description || article.content.substring(0, 160) + '...'

  return {
    title: `${article.title} | الكومبيس`,
    description,
    keywords: article.category,
    authors: [{ name: article.author }],
    openGraph: {
      title: article.title,
      description,
      url: articleUrl,
      siteName: 'الكومبيس - Alkompis',
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
      locale: 'ar_SA',
      type: 'article',
      publishedTime: article.date,
      authors: [article.author],
      section: article.category,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description,
      images: [article.image],
      creator: '@alkompis',
    },
    alternates: {
      canonical: articleUrl,
    },
  }
}

export function generateStructuredData(article: Article) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alkompis.se'
  const articleUrl = `${siteUrl}/article/${article.slug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    image: article.image,
    datePublished: article.date,
    dateModified: article.date,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'الكومبيس - Alkompis',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    articleSection: article.category,
    articleBody: article.content,
  }
}

export function generateHomeMetadata(): Metadata {
  return {
    title: 'الكومبيس - موقع الأخبار العربي | Alkompis',
    description: 'موقع إخباري عربي حديث يقدم آخر الأخبار والتقارير من السويد باللغة العربية',
    keywords: 'أخبار، السويد، عربي، أخبار السويد، الأخبار العربية',
    openGraph: {
      title: 'الكومبيس - موقع الأخبار العربي',
      description: 'موقع إخباري عربي حديث يقدم آخر الأخبار والتقارير من السويد باللغة العربية',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'https://alkompis.se',
      siteName: 'الكومبيس - Alkompis',
      locale: 'ar_SA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'الكومبيس - موقع الأخبار العربي',
      description: 'موقع إخباري عربي حديث يقدم آخر الأخبار والتقارير من السويد باللغة العربية',
    },
  }
}

