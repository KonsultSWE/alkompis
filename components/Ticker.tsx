'use client'

import { motion } from 'framer-motion'

const breakingNews = [
  '🚨 خبر عاجل: تطورات جديدة في القضية السياسية',
  '📢 إعلان: مؤتمر صحفي مهم غداً',
  '⚡ آخر الأخبار: نتائج جديدة للدراسة العلمية',
  '🔴 مباشر: تغطية خاصة للأحداث الجارية',
]

export default function Ticker() {
  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-red-600 dark:bg-red-800 text-white py-2 overflow-hidden">
      <div className="flex items-center">
        <div className="flex-shrink-0 px-4 bg-red-700 dark:bg-red-900 font-bold">
          آخر الأخبار
        </div>
        <div className="flex-1 overflow-hidden">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{
              x: [0, -1000],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {breakingNews.map((news, index) => (
              <span key={index} className="px-8 text-sm">
                {news}
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {breakingNews.map((news, index) => (
              <span key={`dup-${index}`} className="px-8 text-sm">
                {news}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

