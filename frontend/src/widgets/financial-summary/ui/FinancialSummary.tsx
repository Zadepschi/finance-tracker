
import { useTranslation } from 'react-i18next';

import type { FinancialStats } from '@/entities/transaction';

import styles from './FinancialSummary.module.scss';

interface FinancialSummaryProps {
  stats: FinancialStats;
  formatMoney: (value: number) => string;
}

function FinancialSummary({
  stats,
  formatMoney,
}: FinancialSummaryProps) {
  const { t } = useTranslation();

  const cards = [
    {
      label: t('Balance'),
      value: formatMoney(stats.balance),
      icon: '↗',
      className: styles.balanceCard,
    },
    {
      label: t('Income'),
      value: formatMoney(stats.income),
      icon: '↑',
      className: styles.incomeCard,
    },
    {
      label: t('Expenses'),
      value: formatMoney(stats.expense),
      icon: '↓',
      className: styles.expenseCard,
    },
    {
      label: t('Transactions'),
      value: stats.count,
      icon: '#',
      className: styles.transactionsCard,
    },
  ];

  return (
    <section className={styles.summaryGrid}>
      {cards.map((card) => (
        <div
          key={card.label}
          className={`${styles.summaryCard} ${card.className}`}
        >
          <div className={styles.summaryIcon}>
            {card.icon}
          </div>

          <div className={styles.cardContent}>
            <span className={styles.summaryLabel}>
              {card.label}
            </span>

            <strong className={styles.summaryValue}>
              {card.value}
            </strong>
          </div>
        </div>
      ))}
    </section>
  );
}

export default FinancialSummary;
