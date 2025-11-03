'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

interface ArticleKeywordsProps {
  keywords?: string[]
}

export default function ArticleKeywords({ keywords }: ArticleKeywordsProps) {
  if (!keywords || keywords.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
      {keywords.map((keyword, index) => (
        <motion.div
          key={keyword}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <Link
            href={`/search?keyword=${encodeURIComponent(keyword)}`}
            className="inline-block px-3 py-1.5 text-xs sm:text-sm font-medium bg-gray-100 dark:bg-[#3c4043] text-gray-700 dark:text-gray-300 hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 rounded-full transition-all duration-200 border border-transparent hover:border-red-300 dark:hover:border-red-800"
          >
            #{keyword}
          </Link>
        </motion.div>
      ))}
    </div>
  )
}

