import { useEffect, useState } from 'react';
import { portfolioContent } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

const storageKey = 'haoyang-locale';

function getStoredLocale(): Locale {
  const storedLocale = localStorage.getItem(storageKey);

  return storedLocale === 'en' || storedLocale === 'no' ? storedLocale : 'no';
}

export function useLanguage() {
  const [locale, setLocale] = useState<Locale>(getStoredLocale);

  useEffect(() => {
    localStorage.setItem(storageKey, locale);
    document.documentElement.lang = locale;
    document.title = portfolioContent[locale].metadata.title;
  }, [locale]);

  function toggleLocale() {
    setLocale((currentLocale) => (currentLocale === 'no' ? 'en' : 'no'));
  }

  return { locale, setLocale, toggleLocale };
}
