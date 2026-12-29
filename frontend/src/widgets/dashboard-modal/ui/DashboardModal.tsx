import { useTranslation } from 'react-i18next';

import type { Transaction } from '@/entities/transaction';

import Dashboard from './Dashboard';

import styles from './DashboardModal.module.scss';

interface DashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: Transaction[];
}

function DashboardModal({
  isOpen,
  onClose,
  transactions,
}: DashboardModalProps) {
  const { t } = useTranslation();

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={styles.modalOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={styles.modalContent}
        onClick={(event) => event.stopPropagation()}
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
          <h2>{t('Dashboard')}</h2>

          <p>{t('Income and expenses by category')}</p>
        </div>

        <Dashboard transactions={transactions} />
      </div>
    </div>
  );
}

export default DashboardModal;