
export type TransactionType = 'income' | 'expense';

export type ExpenseCategory =
  | 'Food'
  | 'Transport'
  | 'Fun'
  | 'Housing'
  | 'Other';

export type IncomeCategory =
  | 'Salary'
  | 'Gifts'
  | 'Side Income'
  | 'Other';

export type TransactionCategory =
  | ExpenseCategory
  | IncomeCategory;

export interface Transaction {
  _id: string;
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  date: string;
  description?: string;
}

export interface CreateTransactionDto {
  type: TransactionType;
  amount: number;
  category: TransactionCategory;
  date: string;
  description?: string;
}

export interface UpdateTransactionDto extends CreateTransactionDto {
  _id: string;
}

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
