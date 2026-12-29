
import { useTranslation } from 'react-i18next';

import styles from './AppHeader.module.scss';

interface AppHeaderProps {
  language: string;
  onToggleLanguage: () => void;
}

function AppHeader({
  language,
  onToggleLanguage,
}: AppHeaderProps) {
  const { t } = useTranslation();

  return (
    <header className={styles.appHeader}>
      <div className={styles.headerContent}>
        <span className={styles.eyebrow}>
          {t('Personal Finance')}
        </span>

        <h1>{t('Finance Tracker')}</h1>

        <p className={styles.headerSubtitle}>
          {t('Manage your income and expenses in one place')}
        </p>
      </div>

      <button
        type="button"
        className={styles.langButton}
        onClick={onToggleLanguage}
        aria-label={t('Change language')}
      >
        {language.startsWith('en') ? 'RU' : 'EN'}
      </button>
    </header>
  );
}

export default AppHeader;
