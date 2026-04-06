import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager } from 'react-native';

// Translation files
import en from './locales/en.json';
import ar from './locales/ar.json';

const LANGUAGES = {
  en: {
    translation: en,
    name: 'English',
    isRTL: false,
  },
  ar: {
    translation: ar,
    name: 'العربية',
    isRTL: true,
  },
};

const LANG_CODES = Object.keys(LANGUAGES);

const LANGUAGE_DETECTOR = {
  type: 'languageDetector',
  async: true,
  detect: async (callback: (lang: string) => void) => {
    try {
      // Get stored language from AsyncStorage
      const storedLanguage = await AsyncStorage.getItem('user-language');
      if (storedLanguage && LANG_CODES.includes(storedLanguage)) {
        return callback(storedLanguage);
      }

      // Get best available language from device
      const bestLanguage = RNLocalize.findBestAvailableLanguage(LANG_CODES);
      return callback(bestLanguage?.languageTag || 'en');
    } catch (error) {
      console.log('Error reading language', error);
      return callback('en');
    }
  },
  init: () => {},
  cacheUserLanguage: async (language: string) => {
    try {
      await AsyncStorage.setItem('user-language', language);
    } catch (error) {
      console.log('Error saving language', error);
    }
  },
};

i18n
  .use(LANGUAGE_DETECTOR)
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    fallbackLng: 'en',
    lng: 'en',
    debug: __DEV__,
    resources: {
      en: {
        translation: en,
      },
      ar: {
        translation: ar,
      },
    },
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    react: {
      useSuspense: false,
    },
  });

// Set RTL based on current language
const setRTL = (language: string) => {
  const isRTL = LANGUAGES[language as keyof typeof LANGUAGES]?.isRTL || false;
  I18nManager.forceRTL(isRTL);
  I18nManager.allowRTL(isRTL);
};

// Listen for language changes
i18n.on('languageChanged', (lng) => {
  setRTL(lng);
});

// Initialize RTL for the first time
setRTL(i18n.language);

export default i18n;
export { LANGUAGES, LANG_CODES };
