import 'server-only';

const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  hi: () => import('@/dictionaries/hi.json').then((module) => module.default),
  hin: () => import('@/dictionaries/hin.json').then((module) => module.default),
};

export const getDictionary = async (locale: 'en' | 'hi' | 'hin' | string) => {
  if (locale === 'hi' || locale === 'hin') {
    return dictionaries[locale]();
  }
  return dictionaries.en();
};
