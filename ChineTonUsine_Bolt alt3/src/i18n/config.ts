import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import des traductions
import frTranslation from '../locales/fr.json';
import enTranslation from '../locales/en.json';
import esTranslation from '../locales/es.json';
import arTranslation from '../locales/ar.json';
import zhTranslation from '../locales/zh.json';
import ptTranslation from '../locales/pt.json';
import nlTranslation from '../locales/nl.json';

const resources = {
    fr: { translation: frTranslation.translation },
    en: { translation: enTranslation.translation },
    es: { translation: esTranslation.translation },
    ar: { translation: arTranslation.translation },
    zh: { translation: zhTranslation.translation },
    pt: { translation: ptTranslation.translation },
    nl: { translation: nlTranslation.translation }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'fr',
        lng: 'fr', // Force français par défaut
        debug: true, // Activer le debug pour voir les erreurs

        keySeparator: false, // Désactive la séparation des clés avec '.'
        nsSeparator: false,  // Désactive la séparation des namespaces

        interpolation: {
            escapeValue: false,
        },

        detection: {
            order: ['localStorage', 'navigator', 'htmlTag'],
            caches: ['localStorage'],
            lookupLocalStorage: 'language'
        },

        // Forcer le rechargement en cas de problème de cache
        initImmediate: false,
        cleanCode: true,
        load: 'all'
    });

export default i18n;
