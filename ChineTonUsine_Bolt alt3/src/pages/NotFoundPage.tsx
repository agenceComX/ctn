import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import Button from '../components/Button';

const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 py-12">
      <h1 className="text-6xl font-bold text-blue-700">404</h1>
      <h2 className="mt-4 text-2xl font-bold text-gray-900">{t('page.non.trouvee')}</h2>
      <p className="mt-2 text-gray-600 text-center max-w-md">
        {t('page.non.trouvee.description')}
      </p>
      <div className="mt-8">
        <Link to="/">
          <Button variant="primary">
            {t('retour.accueil')}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;