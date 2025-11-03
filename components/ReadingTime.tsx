'use client'

interface ReadingTimeProps {
  content: string
}

export default function ReadingTime({ content }: ReadingTimeProps) {
  // Average reading speed: 200-250 words per minute for Arabic
  // Using 200 as a conservative estimate
  const wordsPerMinute = 200
  
  // Simple word count (splitting by spaces and Arabic punctuation)
  const wordCount = content
    .replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 0).length
  
  const readingTime = Math.ceil(wordCount / wordsPerMinute)
  
  return (
    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
      ⏱️ {readingTime} دقيقة
    </span>
  )
}

