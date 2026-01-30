import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { UserCurrency } from '../types';
import { getCurrencyName } from '../data/exchangeRates';

const CURRENCY_STORAGE_KEY = 'currency';
const VALID_CURRENCIES: UserCurrency[] = ['EUR', 'USD', 'GBP', 'CNY', 'AED'];

interface CurrencyContextType {
  currency: UserCurrency;
  setCurrency: (currency: UserCurrency) => void;
  currencyNames: Record<UserCurrency, string>;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<UserCurrency>(() => {
    const storedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY) as UserCurrency;
    return VALID_CURRENCIES.includes(storedCurrency) ? storedCurrency : 'EUR';
  });

  const changeCurrency = useCallback((newCurrency: UserCurrency) => {
    setCurrencyState(newCurrency);
    localStorage.setItem(CURRENCY_STORAGE_KEY, newCurrency);
  }, []);

  // Mémoïsation des noms de devises
  const currencyNames = useMemo<Record<UserCurrency, string>>(() => ({
    CNY: getCurrencyName('CNY'),
    EUR: getCurrencyName('EUR'),
    USD: getCurrencyName('USD'),
    GBP: getCurrencyName('GBP'),
    AED: getCurrencyName('AED'),
  }), []);

  const contextValue = useMemo(() => ({ 
    currency, 
    setCurrency: changeCurrency, 
    currencyNames 
  }), [currency, changeCurrency, currencyNames]);

  return (
    <CurrencyContext.Provider value={contextValue}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};