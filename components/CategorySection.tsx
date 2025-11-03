'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import NewsCard from './NewsCard'
import { getCategorySlug } from '@/lib/categoryMapping'

interface Article {
  id: number
  slug: string
  title: string
  category: string
  image: string
  date: string
  views: number
}

interface CategorySectionProps {
  category: string
  articles: Article[]
  showAllLink?: boolean
}

export default function CategorySection({ category, articles, showAllLink = true }: CategorySectionProps) {
  if (articles.length === 0) return null

  return (
    <section className="mb-8 sm:mb-10 md:mb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-dark-text">{category}</h2>
        {showAllLink && (
          <Link 
            href={`/category/${getCategorySlug(category)}`} 
            className="text-red-600 dark:text-red-400 hover:underline text-xs sm:text-sm font-medium"
          >
            عرض الكل →
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
        {articles.slice(0, 6).map((article, index) => (
          <NewsCard
            key={article.id}
            id={article.id}
            slug={article.slug}
            title={article.title}
            category={article.category}
            image={article.image}
            date={article.date}
            views={article.views}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}

