import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const ExampleComponent: React.FC = () => {
  ;

  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">{t('bienvenue')}</h1>
      <p className="mb-4">{t('ceci.est.un.exemple')}</p>
      
      <div className="flex space-x-2">
        <button 
          onClick={() => setLanguage('fr')}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          {t('francais')}
        </button>
        <button 
          onClick={() => setLanguage('en')}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          {t('anglais')}
        </button>
        <button 
          onClick={() => setLanguage('es')}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          {t('espagnol')}
        </button>
      </div>
      
      <p className="mt-4 text-sm text-gray-600">
        {t('langue.actuelle')}: {language}
      </p>
    </div>
  );
};

export default ExampleComponent;