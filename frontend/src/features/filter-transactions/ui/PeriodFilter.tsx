
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import type { Transaction } from '@/entities/transaction';

import styles from './PeriodFilter.module.scss';

interface PeriodFilterProps {
  transactions: Transaction[];
  selectedYear: string;
  selectedMonth: string;
  onYearChange: (year: string) => void;
  onMonthChange: (month: string) => void;
}

function PeriodFilter({
  transactions,
  selectedYear,
  selectedMonth,
  onYearChange,
  onMonthChange,
}: PeriodFilterProps) {
  const { t, i18n } = useTranslation();

  const locale = i18n.language.startsWith('ru')
    ? 'ru-RU'
    : 'en-GB';

  const years = useMemo(() => {
    return Array.from(
      new Set(
        transactions
          .filter((transaction) => transaction.date)
          .map((transaction) => transaction.date.slice(0, 4)),
      ),
    ).sort((a, b) => b.localeCompare(a));
  }, [transactions]);

  const months = useMemo(() => {
    return Array.from({ length: 12 }, (_, index) => {
      const value = String(index + 1).padStart(2, '0');

      return {
        value,
        label: new Date(2026, index, 1).toLocaleDateString(
          locale,
          { month: 'long' },
        ),
      };
    });
  }, [locale]);

  return (
    <section className={styles.periodFilters}>
      <h2 className={styles.title}>
        {t('Filter by period')}
      </h2>

      <div className={styles.controls}>
        <select
          className={styles.select}
          value={selectedYear}
          onChange={(event) => onYearChange(event.target.value)}
          aria-label={t('Year')}
        >
          <option value="all">{t('All years')}</option>

          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <select
          className={styles.select}
          value={selectedMonth}
          onChange={(event) => onMonthChange(event.target.value)}
          aria-label={t('Month')}
        >
          <option value="all">{t('All months')}</option>

          {months.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

export default PeriodFilter;
