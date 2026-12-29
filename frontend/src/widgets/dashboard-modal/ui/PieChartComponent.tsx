import { useEffect, useState } from 'react';
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  Tooltip,
} from 'recharts';
import { useTranslation } from 'react-i18next';

import styles from './PieChartComponent.module.scss';

interface PieChartData {
  category: string;
  amount: number;
}

interface PieChartComponentProps {
  data: PieChartData[];
  title: string;
}

const COLORS = [
  '#0088FE',
  '#FF8042',
  '#00C49F',
  '#FFBB28',
  '#A28CF2',
  '#FF6699',
  '#33CC99',
];

const DEFAULT_COLOR = '#0088FE';

function PieChartComponent({
  data,
  title,
}: PieChartComponentProps) {
  const [chartSize, setChartSize] = useState({
    width: 510,
    height: 450,
    radius: 90,
  });

  const { t } = useTranslation();

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;

      if (width < 500) {
        setChartSize({
          width: 300,
          height: 280,
          radius: 60,
        });
      } else if (width < 768) {
        setChartSize({
          width: 400,
          height: 400,
          radius: 75,
        });
      } else {
        setChartSize({
          width: 510,
          height: 450,
          radius: 90,
        });
      }
    };

    updateSize();

    window.addEventListener('resize', updateSize);

    return () => {
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  const renderCustomizedLabel = ({
    percent,
    name,
  }: {
    percent?: number;
    name?: string;
  }) => {
    return `${t(name || '')}: ${((percent || 0) * 100).toFixed(0)}%`;
  };

  return (
    <div className={styles.chartContainer}>
      <h3>{t(title)}</h3>

      <PieChart
        width={chartSize.width}
        height={chartSize.height}
      >
        <Pie
          data={data}
          dataKey="amount"
          nameKey="category"
          cx="50%"
          cy="50%"
          outerRadius={chartSize.radius}
          label={renderCustomizedLabel}
        >
          {data.map((_, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length] ?? DEFAULT_COLOR}
            />
          ))}
        </Pie>

        <Tooltip
          formatter={(value) => [
            `${value}$`,
            t('Amount'),
          ]}
          labelFormatter={(label) => t(String(label))}
        />

        <Legend
          formatter={(value) => t(String(value))}
        />
      </PieChart>
    </div>
  );
}

export default PieChartComponent;