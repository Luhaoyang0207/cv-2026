import { useEffect, useState } from 'react';
import { portfolioContent } from '../data/portfolio';
import type { Locale } from '../types/portfolio';

const storageKey = 'haoyang-locale';

function getStoredLocale(): Locale {
  const storedLocale = localStorage.getItem(storageKey);

  return storedLocale === 'en' || storedLocale === 'no' ? storedLocale : 'no';
}

function setDescription(content: string) {
  let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');

  if (!description) {
    description = document.createElement('meta');
    description.name = 'description';
    document.head.append(description);
  }

  description.content = content;
}

export function useLanguage() {
  const [locale, setLocale] = useState<Locale>(getStoredLocale);

  useEffect(() => {
    const metadata = portfolioContent[locale].metadata;

    localStorage.setItem(storageKey, locale);
    document.documentElement.lang = locale;
    document.title = metadata.title;
    setDescription(metadata.description);
  }, [locale]);

  function toggleLocale() {
    setLocale((currentLocale) => (currentLocale === 'no' ? 'en' : 'no'));
  }

  return { locale, setLocale, toggleLocale };
}
