
import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from '@/entities/transaction';

import type {
  CreateTransactionDto,
  Transaction,
  TransactionCategory,
  TransactionType,
} from '@/entities/transaction';

import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Select } from '@/shared/ui/select';

import styles from './TransactionForm.module.scss';

interface TransactionFormProps {
  editingTransaction: Transaction | null;
  onAddTransaction: (
    data: CreateTransactionDto & { _id?: string },
  ) => Promise<boolean>;
}

const getTodayDate = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

function TransactionForm({
  editingTransaction,
  onAddTransaction,
}: TransactionFormProps) {
  const { t } = useTranslation();

  const [type, setType] = useState<TransactionType>(
    editingTransaction?.type ?? 'expense',
  );

  const [amount, setAmount] = useState(
    editingTransaction ? String(editingTransaction.amount) : '',
  );

  const [category, setCategory] = useState<TransactionCategory | ''>(
    editingTransaction?.category ?? '',
  );

  const [date, setDate] = useState(
    editingTransaction?.date.slice(0, 10) ?? getTodayDate(),
  );

  const [description, setDescription] = useState(
    editingTransaction?.description ?? '',
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories =
    type === 'income'
      ? INCOME_CATEGORIES
      : EXPENSE_CATEGORIES;

  const resetForm = () => {
    setType('expense');
    setAmount('');
    setCategory('');
    setDate(getTodayDate());
    setDescription('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsedAmount = Number(amount);

    if (
      !amount.trim() ||
      !Number.isFinite(parsedAmount) ||
      parsedAmount <= 0 ||
      !category ||
      !date
    ) {
      return;
    }

    const transactionData: CreateTransactionDto & {
      _id?: string;
    } = {
      type,
      amount: parsedAmount,
      category,
      date,
      description: description.trim(),
    };

    if (editingTransaction?._id) {
      transactionData._id = editingTransaction._id;
    }

    try {
      setIsSubmitting(true);

      const success = await onAddTransaction(transactionData);

      if (success) {
        resetForm();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const categoryOptions = categories.map((item) => ({
    value: item,
    label: t(item),
  }));

  return (
    <form
      className={styles.transactionForm}
      onSubmit={handleSubmit}
    >
      <h2 className={styles.formTitle}>
        {t(editingTransaction ? 'Edit Transaction' : 'Add Transaction')}
      </h2>

      <Select
        label={t('Type')}
        name="type"
        value={type}
        onChange={(event) => {
          setType(event.target.value as TransactionType);
          setCategory('');
        }}
        options={[
          { value: 'expense', label: t('Expense') },
          { value: 'income', label: t('Income') },
        ]}
      />

      <Input
        label={t('Amount')}
        name="amount"
        type="number"
        min="0.01"
        step="0.01"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        required
      />

      <Select
        label={t('Category')}
        name="category"
        value={category}
        onChange={(event) =>
          setCategory(event.target.value as TransactionCategory)
        }
        options={categoryOptions}
        placeholder={t('Select category')}
        required
      />

      <Input
        label={t('Date')}
        name="date"
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
        required
      />

      <Input
        label={t('Description')}
        name="description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <Button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {t(
          isSubmitting
            ? 'Saving'
            : editingTransaction
              ? 'Update Transaction'
              : 'Add Transaction',
        )}
      </Button>
    </form>
  );
}

export default TransactionForm;
