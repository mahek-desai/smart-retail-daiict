import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CONTENT, getContentForLanguage } from './content.js';
import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  getLanguageMeta,
  getStoredLanguage,
  normalizeLanguage,
  setStoredLanguage,
} from './config.js';

const I18nContext = createContext(null);

function getIntlLocale(language) {
  return getLanguageMeta(language).locale;
}

export function I18nProvider({ children }) {
  const [language, setLanguageState] = useState(() => getStoredLanguage());

  useEffect(() => {
    const nextLanguage = normalizeLanguage(language);
    setStoredLanguage(nextLanguage);

    const content = getContentForLanguage(nextLanguage);
    const html = document.documentElement;
    html.lang = content.meta.htmlLang;
    html.dataset.language = nextLanguage;

    document.title = content.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', content.meta.description);
    }
  }, [language]);

  const value = useMemo(() => {
    const normalizedLanguage = normalizeLanguage(language);
    const locale = getIntlLocale(normalizedLanguage);
    const content = getContentForLanguage(normalizedLanguage);

    const formatNumber = (value, options = {}) => new Intl.NumberFormat(locale, options).format(value);
    const formatCurrency = (value, options = {}) => new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
      ...options,
    }).format(value);
    const formatCompactCurrency = (value, options = {}) => new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'INR',
      notation: 'compact',
      maximumFractionDigits: 1,
      ...options,
    }).format(value);

    return {
      language: normalizedLanguage,
      locale,
      content,
      languages: SUPPORTED_LANGUAGES,
      setLanguage: (nextLanguage) => setLanguageState(normalizeLanguage(nextLanguage)),
      formatNumber,
      formatCurrency,
      formatCompactCurrency,
    };
  }, [language]);

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return value;
}
