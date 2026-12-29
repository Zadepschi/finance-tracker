import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { Transaction } from '@/entities/transaction';

import PieChartComponent from './PieChartComponent';

import styles from './Dashboard.module.scss';

interface DashboardProps {
  transactions: Transaction[];
}

interface CategoryAmount {
  category: string;
  amount: number;
}

function Dashboard({ transactions }: DashboardProps) {
  const { t, i18n } = useTranslation();

  const stats = useMemo(() => {
    const income = transactions
      .filter((tx) => tx.type === 'income')
      .reduce(
        (sum, tx) => sum + (Number(tx.amount) || 0),
        0,
      );

    const expense = transactions
      .filter((tx) => tx.type === 'expense')
      .reduce(
        (sum, tx) => sum + (Number(tx.amount) || 0),
        0,
      );

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  const expenseData = useMemo<CategoryAmount[]>(() => {
    return transactions
      .filter((tx) => tx.type === 'expense')
      .reduce<CategoryAmount[]>((acc, tx) => {
        const amount = Number(tx.amount) || 0;

        const found = acc.find(
          (item) => item.category === tx.category,
        );

        if (found) {
          found.amount += amount;
        } else {
          acc.push({
            category: tx.category,
            amount,
          });
        }

        return acc;
      }, []);
  }, [transactions]);

  const incomeData = useMemo<CategoryAmount[]>(() => {
    return transactions
      .filter((tx) => tx.type === 'income')
      .reduce<CategoryAmount[]>((acc, tx) => {
        const amount = Number(tx.amount) || 0;

        const found = acc.find(
          (item) => item.category === tx.category,
        );

        if (found) {
          found.amount += amount;
        } else {
          acc.push({
            category: tx.category,
            amount,
          });
        }

        return acc;
      }, []);
  }, [transactions]);

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat(
      i18n.language === 'ru' ? 'ru-RU' : 'en-US',
      {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 2,
      },
    ).format(value);
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles.dashboardSummary}>
        <div className={styles.dashboardStat}>
          <span>{t('Total Income')}</span>

          <strong className={styles.incomeText}>
            {formatMoney(stats.income)}
          </strong>
        </div>

        <div className={styles.dashboardStat}>
          <span>{t('Total Expenses')}</span>

          <strong className={styles.expenseText}>
            {formatMoney(stats.expense)}
          </strong>
        </div>

        <div className={styles.dashboardStat}>
          <span>{t('Net Balance')}</span>

          <strong
            className={
              stats.balance >= 0
                ? styles.balancePositive
                : styles.balanceNegative
            }
          >
            {formatMoney(stats.balance)}
          </strong>
        </div>
      </div>

      <div className={styles.dashboardCharts}>
        <div className={styles.dashboardChartCard}>
          <div className={styles.chartCardHeader}>
            <span
              className={`${styles.chartDot} ${styles.expenseDot}`}
            />

            <div>
              <h3>{t('Expenses by Category')}</h3>
              <p>{t('Where your money goes')}</p>
            </div>
          </div>

          {expenseData.length > 0 ? (
            <PieChartComponent
              data={expenseData}
              title="Expenses by Category"
            />
          ) : (
            <div className={styles.noChartData}>
              {t('No expense data')}
            </div>
          )}
        </div>

        <div className={styles.dashboardChartCard}>
          <div className={styles.chartCardHeader}>
            <span
              className={`${styles.chartDot} ${styles.incomeDot}`}
            />

            <div>
              <h3>{t('Income by Category')}</h3>
              <p>{t('Where your money comes from')}</p>
            </div>
          </div>

          {incomeData.length > 0 ? (
            <PieChartComponent
              data={incomeData}
              title="Income by Category"
            />
          ) : (
            <div className={styles.noChartData}>
              {t('No income data')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;