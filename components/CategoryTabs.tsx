'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const categories = [
  { name: 'الكل', slug: 'all', url: '/' },
  { name: 'الرئيسية', slug: 'home', url: '/category/home' },
  { name: 'الأخبار', slug: 'news', url: '/category/news' },
  { name: 'الرأي', slug: 'opinion', url: '/category/opinion' },
  { name: 'التلفزيون', slug: 'tv', url: '/category/tv' },
  { name: 'التكنولوجيا', slug: 'technology', url: '/category/technology' },
  { name: 'الرياضة', slug: 'sports', url: '/category/sports' },
  { name: 'الثقافة', slug: 'culture', url: '/category/culture' },
]

interface CategoryTabsProps {
  activeCategory?: string
  onCategoryChange?: (category: string) => void
}

export default function CategoryTabs({ activeCategory = 'all', onCategoryChange }: CategoryTabsProps) {
  const [active, setActive] = useState(activeCategory)

  const handleClick = (slug: string) => {
    setActive(slug)
    if (onCategoryChange) {
      onCategoryChange(slug)
    }
  }

  return (
    <div className="w-full overflow-x-auto scrollbar-hide mb-4 sm:mb-6 pt-2 sm:pt-3 md:pt-4">
      <div className="flex items-center gap-2 pb-2 min-w-max sm:min-w-0 px-1 sm:px-0">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={category.url}
            className="flex-shrink-0"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleClick(category.slug)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                active === category.slug
                  ? 'bg-red-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-[#3c4043] text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#5f6368]'
              }`}
            >
              {category.name}
            </motion.button>
          </Link>
        ))}
      </div>
    </div>
  )
}

