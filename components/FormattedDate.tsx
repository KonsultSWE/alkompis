'use client'

import { useMemo } from 'react'

interface FormattedDateProps {
  date: string
  format?: 'short' | 'long' | 'numeric'
}

const arabicMonths = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
]

const arabicMonthsShort = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
]

export default function FormattedDate({ date, format = 'short' }: FormattedDateProps) {
  const formattedDate = useMemo(() => {
    // Parse date consistently - treat as local date to avoid timezone issues
    // Input format: YYYY-MM-DD
    const [year, month, day] = date.split('-').map(Number)
    
    // Validate date components
    if (isNaN(year) || isNaN(month) || isNaN(day) || month < 1 || month > 12 || day < 1 || day > 31) {
      return date // Return original if invalid
    }
    
    const monthIndex = month - 1 // JavaScript months are 0-indexed
    
    if (format === 'long') {
      return `${day} ${arabicMonths[monthIndex]} ${year}`
    } else if (format === 'numeric') {
      return `${day}/${month}/${year}`
    } else {
      // Short format
      return `${day} ${arabicMonthsShort[monthIndex]}`
    }
  }, [date, format])

  return <span suppressHydrationWarning>{formattedDate}</span>
}

