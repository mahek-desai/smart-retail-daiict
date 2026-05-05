export const LANGUAGE_STORAGE_KEY = 'smartshelf-language';
export const DEFAULT_LANGUAGE = 'en';

export const LANGUAGE_META = {
  en: {
    code: 'en',
    locale: 'en-IN',
    label: 'English',
    nativeLabel: 'English',
    shortLabel: 'EN',
  },
  hi: {
    code: 'hi',
    locale: 'hi-IN-u-nu-deva',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    shortLabel: 'हिं',
  },
  gu: {
    code: 'gu',
    locale: 'gu-IN-u-nu-gujr',
    label: 'Gujarati',
    nativeLabel: 'ગુજરાતી',
    shortLabel: 'ગુ',
  },
};

export const SUPPORTED_LANGUAGES = Object.values(LANGUAGE_META);

export function normalizeLanguage(value) {
  const raw = String(value || '').trim().toLowerCase();
  if (!raw) return DEFAULT_LANGUAGE;

  // Accept locale codes, english names, and native-script values.
  if (raw === 'english' || raw.startsWith('en')) return 'en';
  if (raw === 'hindi' || raw.includes('हिं') || raw.startsWith('hi')) return 'hi';
  if (raw === 'gujarati' || raw.includes('ગુજરાત') || raw.startsWith('gu')) return 'gu';

  if (raw.startsWith('hi')) return 'hi';
  if (raw.startsWith('gu')) return 'gu';
  return DEFAULT_LANGUAGE;
}

export function detectBrowserLanguage() {
  if (typeof navigator === 'undefined') return DEFAULT_LANGUAGE;

  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language];

  for (const candidate of candidates) {
    const normalized = normalizeLanguage(candidate);
    if (normalized in LANGUAGE_META) {
      return normalized;
    }
  }

  return DEFAULT_LANGUAGE;
}

export function getStoredLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;

  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return stored ? normalizeLanguage(stored) : detectBrowserLanguage();
}

export function setStoredLanguage(language) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, normalizeLanguage(language));
}

export function getLanguageMeta(language) {
  return LANGUAGE_META[normalizeLanguage(language)] || LANGUAGE_META[DEFAULT_LANGUAGE];
}

export function getApiLanguageHeaders() {
  const language = getStoredLanguage();
  const meta = getLanguageMeta(language);

  return {
    'X-Language': language,
    'Accept-Language': meta.locale,
  };
}
