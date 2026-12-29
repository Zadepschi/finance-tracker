import { useTranslation } from 'react-i18next';

import {
  TransactionList,
  type Transaction,
} from '@/entities/transaction';

import styles from './TransactionsWidget.module.scss';

interface TransactionsWidgetProps {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

function TransactionsWidget({
  transactions,
  loading,
  error,
  onRetry,
  onEdit,
  onDelete,
}: TransactionsWidgetProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.transactionsPanel}>
      {loading ? (
        <div className={styles.stateMessage}>
          <div className={styles.loader} />
          <p>{t('Loading transactions')}...</p>
        </div>
      ) : error ? (
        <div className={`${styles.stateMessage} ${styles.errorState}`}>
          <span className={styles.stateIcon}>!</span>

          <p>{t(error)}</p>

          <button
            type="button"
            onClick={onRetry}
            className={styles.retryButton}
          >
            {t('Try again')}
          </button>
        </div>
      ) : transactions.length === 0 ? (
        <div className={`${styles.stateMessage} ${styles.emptyState}`}>
          <span className={styles.stateIcon}>＋</span>

          <h3>{t('No transactions yet')}</h3>

          <p>
            {t('Add your first transaction using the form.')}
          </p>
        </div>
      ) : (
        <div className={styles.transactionsScroll}>
          <TransactionList
            transactions={transactions}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      )}
    </section>
  );
}

export default TransactionsWidget;