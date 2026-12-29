import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import type { MonthlyFinancialData } from '@/entities/transaction';
import FinanceChart from '@/widgets/analytics/ui/FinanceChart';

import styles from './ChartModal.module.scss';

interface ChartModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: MonthlyFinancialData[];
}

function ChartModal({
  isOpen,
  onClose,
  data,
}: ChartModalProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={styles.modalOverlay}
      onClick={onClose}
    >
      <div
        className={styles.modalContent}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chart-modal-title"
        aria-describedby="chart-modal-description"
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label={t('Close')}
        >
          ×
        </button>

        <div className={styles.modalHeader}>
          <h2 id="chart-modal-title">
            {t('Finance Chart')}
          </h2>

          <p id="chart-modal-description">
            {t('Monthly income and expenses')}
          </p>
        </div>

        <div className={styles.chartWrapper}>
          <FinanceChart data={data} />
        </div>
      </div>
    </div>
  );
}

export default ChartModal;