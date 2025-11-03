'use client'

import { useState } from 'react'
import Image from 'next/image'

interface ArticleImageProps {
  src: string
  alt: string
  priority?: boolean
}

export default function ArticleImage({ src, alt, priority = false }: ArticleImageProps) {
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState(src)

  if (imageError) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center">
        <span className="text-gray-500 dark:text-gray-400 text-sm">فشل تحميل الصورة</span>
      </div>
    )
  }

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      className="object-cover"
      priority={priority}
      sizes="100vw"
      quality={90}
      unoptimized={false}
      onError={() => {
        // Try using the image directly without optimization
        if (!imageSrc.includes('unoptimized')) {
          setImageSrc(src + '&unoptimized=true')
        } else {
          setImageError(true)
        }
      }}
    />
  )
}

