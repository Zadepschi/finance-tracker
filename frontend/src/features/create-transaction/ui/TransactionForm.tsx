
import { useEffect, useState, type FormEvent } from 'react';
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
  ) => void;
}

function TransactionForm({
  editingTransaction,
  onAddTransaction,
}: TransactionFormProps) {
  const { t } = useTranslation();

  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<TransactionCategory | ''>('');
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10),
  );
  const [description, setDescription] = useState('');

  const categories =
    type === 'income'
      ? INCOME_CATEGORIES
      : EXPENSE_CATEGORIES;

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type);
      setAmount(String(editingTransaction.amount));
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date.slice(0, 10));
      setDescription(editingTransaction.description || '');
    }
  }, [editingTransaction]);

  const resetForm = () => {
    setType('expense');
    setAmount('');
    setCategory('');
    setDate(new Date().toISOString().slice(0, 10));
    setDescription('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!amount || !category) return;

    const transactionData: CreateTransactionDto & {
      _id?: string;
    } = {
      type,
      amount: Number.parseFloat(amount),
      category,
      date,
      description,
    };

    if (editingTransaction?._id) {
      transactionData._id = editingTransaction._id;
    }

    onAddTransaction(transactionData);
    resetForm();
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
        min="0"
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

      <Button type="submit" className={styles.submitButton}>
        {t(editingTransaction ? 'Update Transaction' : 'Add Transaction')}
      </Button>
    </form>
  );
}

export default TransactionForm;
