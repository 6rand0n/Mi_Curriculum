import { useLanguageStore } from '@/store/useLanguageStore'
import { es } from '@/locales/es'
import { en } from '@/locales/en'

const dictionaries = { es, en }

export const useTranslation = () => {
  const { language } = useLanguageStore()
  
  return dictionaries[language]
}