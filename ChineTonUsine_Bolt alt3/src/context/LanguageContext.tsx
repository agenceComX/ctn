import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useTranslation as useI18nTranslation } from 'react-i18next';
export type UserLanguage = 'fr' | 'en' | 'es' | 'ar' | 'zh' | 'pt' | 'nl';

interface LanguageContextType {
  language: UserLanguage;
  setLanguage: (lang: UserLanguage) => void;
  t: (key: string, params?: Record<string, any>) => string;
  availableLanguages: UserLanguage[];
  getLanguageName: (lang: UserLanguage) => string;
}

const languageNames: Record<UserLanguage, string> = {
  'fr': 'Français',
  'en': 'English',
  'es': 'Español',
  'ar': 'العربية',
  'zh': '中文',
  'pt': 'Português',
  'nl': 'Nederlands'
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<UserLanguage>('fr');
  const { user } = useAuth();
  const { t: i18nT, i18n } = useI18nTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as UserLanguage;
    if (savedLanguage && Object.keys(languageNames).includes(savedLanguage)) {
      setLanguage(savedLanguage);
      i18n.changeLanguage(savedLanguage);
    } else if (user?.language) {
      setLanguage(user.language);
      i18n.changeLanguage(user.language);
    }
  }, [user, i18n]);

  const handleSetLanguage = (lang: UserLanguage) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string, params?: Record<string, any>): string => {
    // Vérifier que i18n est initialisé
    if (!i18n.isInitialized) {
      console.warn(`⚠️ i18n pas encore initialisé pour la clé: "${key}"`);
      return key;
    }

    // Utilise react-i18next avec support des paramètres
    const result = params ? i18nT(key, params) : i18nT(key);

    // Debug pour identifier les clés non traduites
    if (process.env.NODE_ENV === 'development' && result === key) {
      console.warn(`🔴 Traduction manquante pour la clé: "${key}" en langue: ${language}`);
    }

    return typeof result === 'string' ? result : key;
  };

  const availableLanguages: UserLanguage[] = ['fr', 'en', 'es', 'ar', 'zh', 'pt', 'nl'];

  const getLanguageName = (lang: UserLanguage): string => {
    return languageNames[lang] || lang;
  };

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage: handleSetLanguage,
      t,
      availableLanguages,
      getLanguageName
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
