import i18n from 'i18next'
import {initReactI18next} from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import enJSON from './en.json'
import bnJSON from './bn.json'

// Same shape as BCC_Frontend/src/app/i18n/i18n.ts: the English text is the key, so a string with no
// Bangla entry falls back to itself instead of showing a key name.
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: ['en', 'bn'],
    keySeparator: false,
    nsSeparator: false,
    interpolation: {escapeValue: false},
    resources: {
      en: {translation: enJSON},
      bn: {translation: bnJSON},
    },
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'lang',
      lookupQuerystring: 'lang',
    },
  })

i18n.on('languageChanged', (lng) => {
  document.documentElement.setAttribute('lang', lng.startsWith('bn') ? 'bn' : 'en')
})

export default i18n
