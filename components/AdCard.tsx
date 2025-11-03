'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import sponsoredArticles from '@/data/sponsored-articles.json'

interface AdCardProps {
  index?: number
}

export default function AdCard({ index = 0 }: AdCardProps) {
  const article = sponsoredArticles[index % sponsoredArticles.length]
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className={`block bg-gradient-to-br ${article.bgColor} rounded-lg p-4 sm:p-6 md:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group`}
    >
      <Link href={`/sponsored/${article.slug}`} className="block">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 dark:bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 dark:bg-white/10 rounded-full blur-xl -ml-12 -mb-12"></div>
        
        <div className="relative z-10">
          {/* Logo/Brand Icon */}
          <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">
            {article.logo}
          </div>
          
          {/* Brand Name */}
          <div className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white/80 mb-2 sm:mb-3 uppercase tracking-wider">
            {article.brand}
          </div>
          
          {/* Title */}
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 leading-tight">
            {article.title}
          </h3>
          
          {/* Description */}
          <p className="text-sm sm:text-base text-gray-800 dark:text-white opacity-90 mb-4 sm:mb-5 leading-relaxed">
            {article.description}
          </p>
          
          {/* CTA Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-white/80 dark:bg-white/20 backdrop-blur-sm border-2 border-gray-900/30 dark:border-white/30 rounded-lg px-4 sm:px-6 py-2 sm:py-3 group-hover:bg-white dark:group-hover:bg-white/30 transition-all duration-300"
          >
            <span className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
              {article.cta} →
            </span>
          </motion.div>
        </div>
        
        {/* Small "Ad" label */}
        <div className="absolute top-2 left-2 bg-gray-900/20 dark:bg-black/20 backdrop-blur-sm rounded px-2 py-1">
          <span className="text-[10px] text-gray-900 dark:text-white/70 font-medium">إعلان</span>
        </div>
      </Link>
    </motion.div>
  )
}

