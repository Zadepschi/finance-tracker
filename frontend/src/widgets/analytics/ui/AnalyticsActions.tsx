import { useTranslation } from 'react-i18next';

import styles from './AnalyticsActions.module.scss';

interface AnalyticsActionsProps {
  onShowChart: () => void;
  onShowDashboard: () => void;
}

function AnalyticsActions({
  onShowChart,
  onShowDashboard,
}: AnalyticsActionsProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.analyticsActions}>
      <button
        type="button"
        className={styles.analyticsButton}
        onClick={onShowChart}
      >
        <span
          className={styles.analyticsButtonIcon}
          aria-hidden="true"
        >
          📊
        </span>

        {t('Finance Chart')}
      </button>

      <button
        type="button"
        className={styles.analyticsButton}
        onClick={onShowDashboard}
      >
        <span
          className={styles.analyticsButtonIcon}
          aria-hidden="true"
        >
          📈
        </span>

        {t('Dashboard')}
      </button>
    </section>
  );
}

export default AnalyticsActions;