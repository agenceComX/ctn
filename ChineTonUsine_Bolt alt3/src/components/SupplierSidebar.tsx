import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import {
  Home,
  Package,
  BarChart3,
  MessageSquare,
  FileText,
  Settings,
  Users,
  Star
} from 'lucide-react';

const SupplierSidebar: React.FC = () => {
  const { t } = useLanguage();
  const supplierMenuItems = [
    { label: 'supplier.sidebar.dashboard', icon: <Home size={20} />, to: '/supplier/dashboard' },
    { label: 'supplier.sidebar.products', icon: <Package size={20} />, to: '/supplier/products-new' },
    { label: 'supplier.sidebar.customers', icon: <Users size={20} />, to: '/supplier/customers' },
    { label: 'supplier.sidebar.messages', icon: <MessageSquare size={20} />, to: '/supplier/messages' },
    { label: 'supplier.sidebar.documents', icon: <FileText size={20} />, to: '/supplier/documents' },
    { label: 'supplier.sidebar.reviews', icon: <Star size={20} />, to: '/supplier/reviews' },
    { label: 'supplier.sidebar.analytics', icon: <BarChart3 size={20} />, to: '/supplier/analytics' },
    { label: 'supplier.sidebar.settings', icon: <Settings size={20} />, to: '/supplier/settings' },
  ];

  return (
    <aside
      className="sticky top-0 left-0 w-64 z-30 flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-lg"
      style={{ height: 'calc(100vh - 120px)', alignSelf: 'flex-start' }}
    >
      <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex-shrink-0">
        <span className="text-xl font-bold tracking-tight text-blue-600 dark:text-blue-400">{t('supplier.sidebar.title')}</span>
      </div>
      <nav className="flex-1 py-4 px-3 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">
        <div className="space-y-1">
          {supplierMenuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 ${isActive ? 'bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-semibold border-r-3 border-blue-600' : ''
                }`
              }
            >
              <span className="mr-3 text-blue-500 dark:text-blue-400 group-hover:scale-110 transition-transform">{item.icon}</span>
              <span className="truncate text-sm font-medium">{t(item.label)}</span>
            </NavLink>
          ))}
        </div>
      </nav>
      <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800 flex-shrink-0">
        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          {t('supplier.sidebar.title')} {t('version')}
        </div>
      </div>
    </aside>
  );
};

export default SupplierSidebar;
