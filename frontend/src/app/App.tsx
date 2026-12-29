
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2';

import './styles/index.scss';

import {
  aggregateByMonth,
  calculateFinancialStats,
  createTransaction,
  deleteTransaction,
  updateTransaction,
  type CreateTransactionDto,
} from '@/entities/transaction';

import { useEditTransaction } from '@/features/edit-transaction';
import { useTransactions } from '@/features/load-transactions';
import { PeriodFilter } from '@/features/filter-transactions';

import { AppHeader } from '@/widgets/app-header';
import { FinancialSummary } from '@/widgets/financial-summary';
import { TransactionFormSection } from '@/widgets/transaction-form-section';
import { AnalyticsActions } from '@/widgets/analytics';
import { TransactionsWidget } from '@/widgets/transaction-list';
import { ChartModal } from '@/widgets/chart-modal';
import { DashboardModal } from '@/widgets/dashboard-modal';

import { formatCurrency } from '@/shared/lib/formatCurrency';

import { I18nProvider } from './providers';

function DashboardPage() {
  const { t, i18n } = useTranslation();

  const {
    transactions,
    loading,
    error,
    fetchTransactions,
  } = useTransactions();

  const {
    editingTransaction,
    startEditing,
    stopEditing,
  } = useEditTransaction();

  const [chartOpen, setChartOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);

  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('all');

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      if (!transaction.date) return false;

      const year = transaction.date.slice(0, 4);
      const month = transaction.date.slice(5, 7);

      const matchesYear =
        selectedYear === 'all' || year === selectedYear;

      const matchesMonth =
        selectedMonth === 'all' || month === selectedMonth;

      return matchesYear && matchesMonth;
    });
  }, [transactions, selectedYear, selectedMonth]);

  const financialStats = useMemo(
    () => calculateFinancialStats(filteredTransactions),
    [filteredTransactions],
  );

  const chartData = useMemo(
    () => aggregateByMonth(filteredTransactions),
    [filteredTransactions],
  );

  const moneyFormatter = (value: number) =>
    formatCurrency(value, i18n.language);

  const toggleLanguage = () => {
    const nextLanguage = i18n.language.startsWith('ru')
      ? 'en'
      : 'ru';

    void i18n.changeLanguage(nextLanguage);
  };

  const handleAddOrUpdate = async (
    data: CreateTransactionDto & { _id?: string },
  ) => {
    try {
      if (data._id) {
        await updateTransaction(data._id, data);

        await Swal.fire({
          title: t('Updated!'),
          text: t('The transaction has been updated.'),
          icon: 'success',
          confirmButtonColor: '#2563eb',
        });
      } else {
        await createTransaction(data);

        await Swal.fire({
          title: t('Added!'),
          text: t('The transaction has been added.'),
          icon: 'success',
          confirmButtonColor: '#2563eb',
        });
      }

      stopEditing();
      await fetchTransactions();
    } catch (error) {
      console.error('Transaction save error:', error);

      await Swal.fire({
        title: t('Error'),
        text: t('Failed to save the transaction'),
        icon: 'error',
        confirmButtonColor: '#dc2626',
      });
    }
  };

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: t('Are you sure?'),
      text: t('Do you really want to delete this transaction?'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#64748b',
      confirmButtonText: t('Yes, delete it'),
      cancelButtonText: t('Cancel'),
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      await deleteTransaction(id);
      await fetchTransactions();

      await Swal.fire({
        title: t('Deleted!'),
        text: t('The transaction has been deleted.'),
        icon: 'success',
        confirmButtonColor: '#2563eb',
      });
    } catch (error) {
      console.error('Transaction delete error:', error);

      await Swal.fire({
        title: t('Error'),
        text: t('Failed to delete the transaction'),
        icon: 'error',
        confirmButtonColor: '#dc2626',
      });
    }
  };

  return (
    <div className="app">
      <main className="container">
        <AppHeader
          language={i18n.language}
          onToggleLanguage={toggleLanguage}
        />

        <FinancialSummary
          stats={financialStats}
          formatMoney={moneyFormatter}
        />

        {/* DASHBOARD TOOLBAR */}
        <div className="dashboard-toolbar">
          <PeriodFilter
            transactions={transactions}
            selectedYear={selectedYear}
            selectedMonth={selectedMonth}
            onYearChange={setSelectedYear}
            onMonthChange={setSelectedMonth}
          />

          <AnalyticsActions
            onShowChart={() => setChartOpen(true)}
            onShowDashboard={() => setDashboardOpen(true)}
          />
        </div>

        {/* MAIN CONTENT */}
        <section className="app-content">
          <div className="left-column">
            <TransactionFormSection
              editingTransaction={editingTransaction}
              onAddTransaction={handleAddOrUpdate}
              onCancelEdit={stopEditing}
            />
          </div>

          <TransactionsWidget
            transactions={filteredTransactions}
            loading={loading}
            error={error}
            onRetry={fetchTransactions}
            onEdit={startEditing}
            onDelete={handleDelete}
          />
        </section>
      </main>

      <ChartModal
        isOpen={chartOpen}
        onClose={() => setChartOpen(false)}
        data={chartData}
      />

      <DashboardModal
        isOpen={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
        transactions={filteredTransactions}
      />

      {loading && (
        <span className="sr-only" aria-live="polite">
          {t('Loading transactions')}
        </span>
      )}

      {error && (
        <span className="sr-only" role="alert">
          {t(error)}
        </span>
      )}
    </div>
  );
}

function App() {
  return (
    <I18nProvider>
      <DashboardPage />
    </I18nProvider>
  );
}

export default App;
