import { useState } from 'react';

import type { Transaction } from '@/entities/transaction';

export function useEditTransaction() {
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);

  const startEditing = (transaction: Transaction) => {
    setEditingTransaction(transaction);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const stopEditing = () => {
    setEditingTransaction(null);
  };

  return {
    editingTransaction,
    startEditing,
    stopEditing,
  };
}