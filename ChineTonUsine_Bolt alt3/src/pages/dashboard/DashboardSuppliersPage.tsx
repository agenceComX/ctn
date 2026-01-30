import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useLanguage } from '../context/LanguageContext';

const DashboardSuppliersPage: React.FC = () => (
  <div>
    <h1 className="text-2xl font-bold mb-4">{t('fournisseurs')}</h1>
    <p className="text-gray-600 dark:text-gray-300">Gérez vos fournisseurs ici.</p>
  </div>
);

export default DashboardSuppliersPage;
