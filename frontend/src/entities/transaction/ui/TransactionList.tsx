
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { Transaction } from '../model/transaction.types';
import TransactionItem from './TransactionItem';

import styles from './TransactionList.module.scss';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
}

function TransactionList({
  transactions,
  onEdit,
  onDelete,
}: TransactionListProps) {
  const { t, i18n } = useTranslation();

  const locale = i18n.language.startsWith('ru')
    ? 'ru-RU'
    : 'en-GB';

  const groupedByMonth = useMemo(() => {
    return transactions.reduce<Record<string, Transaction[]>>(
      (groups, transaction) => {
        if (!transaction.date) return groups;

        const month = transaction.date.slice(0, 7);

        if (!groups[month]) {
          groups[month] = [];
        }

        groups[month].push(transaction);

        return groups;
      },
      {},
    );
  }, [transactions]);

  const sortedMonths = Object.keys(groupedByMonth).sort(
    (a, b) => b.localeCompare(a),
  );

  return (
    <div className={styles.transactionContainer}>
      <div className={styles.listHeader}>
        <h2 className={styles.title}>
          {t('My Transactions')}
        </h2>
      </div>

      <div className={styles.listContent}>
        {transactions.length === 0 ? (
          <p className={styles.emptyMessage}>
            {t('No transactions')}
          </p>
        ) : sortedMonths.length === 0 ? (
          <p className={styles.emptyMessage}>
            {t('No transactions')}
          </p>
        ) : (
          sortedMonths.map((month) => {
            const monthTransactions = groupedByMonth[month];

            if (!monthTransactions) return null;

            const formattedMonth = new Date(
              `${month}-01T00:00:00`,
            ).toLocaleDateString(locale, {
              month: 'long',
              year: 'numeric',
            });

            return (
              <div key={month} className={styles.monthGroup}>
                <h3 className={styles.monthTitle}>
                  {formattedMonth}
                </h3>

                <ul className={styles.transactionList}>
                  {monthTransactions.map((transaction) => (
                    <TransactionItem
                      key={transaction._id}
                      transaction={transaction}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  ))}
                </ul>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default TransactionList;
