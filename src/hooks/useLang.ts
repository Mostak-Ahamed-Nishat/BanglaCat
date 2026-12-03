import {useTranslation} from 'react-i18next'

// Mirrors BCC_Frontend/src/app/hooks/useLang.tsx so code moves between the two unchanged.
export const useLang = () => {
  const {t, i18n} = useTranslation()

  const lang = i18n.language?.startsWith('bn') ? 'bn' : 'en'

  const changeLanguage = (locale: 'en' | 'bn') => {
    if (lang !== locale) i18n.changeLanguage(locale)
  }

  return {t, lang, isEnglish: lang === 'en', isBangla: lang === 'bn', changeLanguage}
}
