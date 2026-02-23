import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  es: {
    translation: {
      nav: {
        dashboard: 'Dashboard',
        history: 'Historial',
        technology: 'Tecnología',
        documentation: 'Documentación',
        changeLanguage: 'Cambiar Idioma',
      },
      pages: {
        dashboard: 'Dashboard',
        history: 'Historial',
        technology: 'Tecnología',
        documentation: 'Documentación',
      },
    },
  },
  en: {
    translation: {
      nav: {
        dashboard: 'Dashboard',
        history: 'History',
        technology: 'Technology',
        documentation: 'Documentation',
        changeLanguage: 'Change Language',
      },
      pages: {
        dashboard: 'Dashboard',
        history: 'History',
        technology: 'Technology',
        documentation: 'Documentation',
      },
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'es',
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
