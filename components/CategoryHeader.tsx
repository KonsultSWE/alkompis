'use client'

import { motion } from 'framer-motion'

interface CategoryHeaderProps {
  categoryName: string
  articleCount: number
}

export default function CategoryHeader({ categoryName, articleCount }: CategoryHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-6 sm:mb-8 pt-2 sm:pt-4"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-1 sm:mb-2">
            {categoryName}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400">
            {articleCount} مقال
          </p>
        </div>
        <motion.div
          className="hidden md:flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-red-600 text-white rounded-full cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-xs sm:text-sm font-semibold">🔥</span>
          <span className="text-xs sm:text-sm font-semibold">الأكثر تفاعلاً</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

