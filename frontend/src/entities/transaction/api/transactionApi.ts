import type { AxiosResponse } from 'axios';

import { apiClient } from '@/shared/api/apiClient';

import type {
  CreateTransactionDto,
  Transaction,
} from '../model/transaction.types';

export const getTransactions = (): Promise<
  AxiosResponse<Transaction[]>
> => {
  return apiClient.get<Transaction[]>('/transactions');
};

export const createTransaction = (
  data: CreateTransactionDto,
): Promise<AxiosResponse<unknown>> => {
  return apiClient.post('/transactions', data);
};

export const updateTransaction = (
  id: string,
  data: CreateTransactionDto & { _id?: string },
): Promise<AxiosResponse<unknown>> => {
  return apiClient.put(`/transactions/${id}`, data);
};

export const deleteTransaction = (
  id: string,
): Promise<AxiosResponse<unknown>> => {
  return apiClient.delete(`/transactions/${id}`);
};