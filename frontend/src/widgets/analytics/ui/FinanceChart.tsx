import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTranslation } from 'react-i18next';

import type { MonthlyFinancialData } from '@/entities/transaction';

import styles from './FinanceChart.module.scss';

interface FinanceChartProps {
  data: MonthlyFinancialData[];
}

function FinanceChart({ data }: FinanceChartProps) {
  const { t } = useTranslation();

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart
        data={data}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
        barCategoryGap="30%"
        barGap={5}
      >
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="date" />

        <YAxis />

        <Tooltip
          content={({ active, payload, label }) => {
            if (!active || !payload?.length) {
              return null;
            }

            return (
              <div className={styles.tooltip}>
                <p>{label}</p>

                {payload.map((entry, index) => (
                  <p
                    key={`${entry.name ?? 'value'}-${index}`}
                    style={{ color: entry.color }}
                  >
                    {t(String(entry.name ?? ''))}:{' '}
                    {entry.value ?? 0}
                  </p>
                ))}
              </div>
            );
          }}
        />

        <Legend
          content={({ payload }) => {
            if (!payload?.length) {
              return null;
            }

            return (
              <div className={styles.legend}>
                {payload.map((entry, index) => (
                  <span
                    key={`${entry.value ?? 'item'}-${index}`}
                    className={styles.legendItem}
                  >
                    <span
                      className={styles.legendColor}
                      style={{
                        backgroundColor: entry.color,
                      }}
                    />

                    {t(String(entry.value ?? ''))}
                  </span>
                ))}
              </div>
            );
          }}
        />

        <Bar
          dataKey="income"
          fill="#4caf50"
          name="Income"
          barSize={20}
        />

        <Bar
          dataKey="expense"
          fill="#f44336"
          name="Expense"
          barSize={20}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default FinanceChart;