import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import des ressources de traduction depuis les fichiers JSON
import fr from '../locales/fr.json';
import en from '../locales/en.json';
import es from '../locales/es.json';
import ar from '../locales/ar.json';
import zh from '../locales/zh.json';
import pt from '../locales/pt.json';
import nl from '../locales/nl.json';

// Configuration des ressources avec la bonne structure
const resources = {
    fr: {
        translation: fr.translation
    },
    en: {
        translation: en.translation
    },
    es: {
        translation: es.translation
    },
    ar: {
        translation: ar.translation
    },
    zh: {
        translation: zh.translation
    },
    pt: {
        translation: pt.translation
    },
    nl: {
        translation: nl.translation
    },
};

i18n
    // Connexion avec React
    .use(initReactI18next)
    // Initialisation
    .init({
        resources,
        lng: 'fr', // Langue par défaut
        fallbackLng: 'fr',
        defaultNS: 'translation',

        interpolation: {
            escapeValue: false, // React gère déjà l'échappement
        },

        debug: process.env.NODE_ENV === 'development',
    });

// Log d'initialisation en développement
if (process.env.NODE_ENV === 'development') {
    i18n.on('initialized', (options) => {
        console.log('🌐 i18next initialisé avec les langues:', Object.keys(options.resources || {}));
    });

    i18n.on('languageChanged', (lng) => {
        console.log('🌐 Langue changée vers:', lng);
    });
}

export default i18n;
