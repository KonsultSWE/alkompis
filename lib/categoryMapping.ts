// Category mapping: Arabic name -> English slug
export const categoryMapping: Record<string, string> = {
  'الرئيسية': 'home',
  'الأخبار': 'news',
  'الرأي': 'opinion',
  'التلفزيون': 'tv',
  'التكنولوجيا': 'technology',
  'الرياضة': 'sports',
  'الثقافة': 'culture',
  'الصحة': 'health',
  'الاقتصاد': 'economy',
  'البيئة': 'environment',
  'التعليم': 'education',
  'بودكاست': 'podcast',
  'إكسترا': 'extra',
  'المجتمع': 'society',
}

// Reverse mapping: English slug -> Arabic name
export const categoryReverseMapping: Record<string, string> = {
  'home': 'الرئيسية',
  'news': 'الأخبار',
  'opinion': 'الرأي',
  'tv': 'التلفزيون',
  'technology': 'التكنولوجيا',
  'sports': 'الرياضة',
  'culture': 'الثقافة',
  'health': 'الصحة',
  'economy': 'الاقتصاد',
  'environment': 'البيئة',
  'education': 'التعليم',
  'podcast': 'بودكاست',
  'extra': 'إكسترا',
  'society': 'المجتمع',
}

/**
 * Convert Arabic category name to English slug
 */
export function getCategorySlug(arabicName: string): string {
  return categoryMapping[arabicName] || arabicName.toLowerCase().replace(/\s+/g, '-')
}

/**
 * Convert English slug to Arabic category name
 */
export function getCategoryName(englishSlug: string): string {
  return categoryReverseMapping[englishSlug] || englishSlug
}

