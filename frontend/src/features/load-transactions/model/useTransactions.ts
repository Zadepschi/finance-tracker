
import { useCallback, useEffect, useState } from 'react';

import {
  getTransactions,
  type Transaction,
} from '@/entities/transaction';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initial loading
  useEffect(() => {
    let isActive = true;

    const loadTransactions = async () => {
      try {
        const response = await getTransactions();

        if (isActive) {
          setTransactions(response.data);
          setError(null);
        }
      } catch {
        if (isActive) {
          setError('Failed to load transactions');
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void loadTransactions();

    return () => {
      isActive = false;
    };
  }, []);

  // Manual refresh
  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getTransactions();

      setTransactions(response.data);
    } catch {
      setError('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
  };
}
