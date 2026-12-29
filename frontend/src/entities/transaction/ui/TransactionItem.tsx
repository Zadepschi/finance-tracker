import { useTranslation } from 'react-i18next';

import type { Transaction } from '../model/transaction.types';

import { Button } from '@/shared/ui/button';

import styles from './TransactionItem.module.scss';

interface TransactionItemProps {
  transaction: Transaction;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

function TransactionItem({
  transaction,
  onEdit,
  onDelete,
}: TransactionItemProps) {
  const { t } = useTranslation();

  const isIncome = transaction.type === 'income';

  return (
    <li className={styles.transactionItem}>
      <div className={styles.transactionHeader}>
        <span
          className={`${styles.type} ${
            isIncome ? styles.income : styles.expense
          }`}
        >
          {t(isIncome ? 'Income' : 'Expense')}
        </span>

        <span className={styles.amount}>
          {isIncome ? '+' : '-'}
          {transaction.amount}$
        </span>
      </div>

      <div className={styles.details}>
        <div className={styles.detail}>
          <strong>{t('Category')}</strong>
          <span>{t(transaction.category)}</span>
        </div>

        <div className={styles.detail}>
          <strong>{t('Date')}</strong>
          <span>{transaction.date.slice(0, 10)}</span>
        </div>

        <div className={`${styles.detail} ${styles.description}`}>
          <strong>{t('Description')}</strong>
          <span>{transaction.description || '—'}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <Button
          variant="danger"
          className={styles.deleteButton}
          onClick={() => onDelete(transaction._id)}
        >
          {t('Delete')}
        </Button>

        <Button
          variant="primary"
          className={styles.editButton}
          onClick={() => onEdit(transaction)}
        >
          {t('Edit')}
        </Button>
      </div>
    </li>
  );
}

export default TransactionItem;