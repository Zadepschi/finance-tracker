
import { useTranslation } from 'react-i18next';

import type {
  CreateTransactionDto,
  Transaction,
} from '@/entities/transaction';

import { TransactionForm } from '@/features/create-transaction';

import styles from './TransactionFormSection.module.scss';

interface TransactionFormSectionProps {
  editingTransaction: Transaction | null;
  onAddTransaction: (
    data: CreateTransactionDto & { _id?: string },
  ) => Promise<boolean>;
  onCancelEdit: () => void;
}

function TransactionFormSection({
  editingTransaction,
  onAddTransaction,
  onCancelEdit,
}: TransactionFormSectionProps) {
  const { t } = useTranslation();

  return (
    <section className={styles.formSection}>
      <div className={styles.sectionHeader}>
        {editingTransaction && (
          <button
            type="button"
            className={styles.cancelEditButton}
            onClick={onCancelEdit}
          >
            {t('Cancel')}
          </button>
        )}
      </div>

      <TransactionForm
  key={editingTransaction?._id ?? 'new'}
  editingTransaction={editingTransaction}
  onAddTransaction={onAddTransaction}
/>
    </section>
  );
}

export default TransactionFormSection;
