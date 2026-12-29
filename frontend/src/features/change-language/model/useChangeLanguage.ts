import { useTranslation } from 'react-i18next';

import type { Language } from '@/shared/types/common.types';

export function useChangeLanguage() {
  const { i18n } = useTranslation();

  const currentLanguage: Language =
    i18n.language.startsWith('ru') ? 'ru' : 'en';

  const toggleLanguage = () => {
    const nextLanguage: Language =
      currentLanguage === 'ru' ? 'en' : 'ru';

    void i18n.changeLanguage(nextLanguage);
  };

  return {
    currentLanguage,
    toggleLanguage,
  };
}