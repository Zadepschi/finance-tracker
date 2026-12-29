import type { Transaction } from '../model/transaction.types';

export interface FinancialStats {
  income: number;
  expense: number;
  balance: number;
  count: number;
}

export interface MonthlyFinancialData {
  date: string;
  income: number;
  expense: number;
}

export const aggregateByMonth = (
  transactions: Transaction[],
): MonthlyFinancialData[] => {
  const monthly: Record<string, MonthlyFinancialData> = {};

  transactions.forEach((tx) => {
    if (!tx.date) return;

    const month = tx.date.slice(0, 7);

    if (!monthly[month]) {
      monthly[month] = {
        date: month,
        income: 0,
        expense: 0,
      };
    }

    if (tx.type === 'income') {
      monthly[month].income += Number(tx.amount) || 0;
    } else {
      monthly[month].expense += Number(tx.amount) || 0;
    }
  });

  return Object.values(monthly).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
};

export const calculateFinancialStats = (
  transactions: Transaction[],
): FinancialStats => {
  const income = transactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0);

  const expense = transactions
    .filter((tx) => tx.type === 'expense')
    .reduce((sum, tx) => sum + (Number(tx.amount) || 0), 0);

  return {
    income,
    expense,
    balance: income - expense,
    count: transactions.length,
  };
};