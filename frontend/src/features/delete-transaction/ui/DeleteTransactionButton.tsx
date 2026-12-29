import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Swal from 'sweetalert2';

import { deleteTransaction } from '@/entities/transaction';
import { Button } from '@/shared/ui/button';

import styles from './DeleteTransactionButton.module.scss';

interface DeleteTransactionButtonProps {
  transactionId: string;
  onDeleted: () => void;
}

function DeleteTransactionButton({
  transactionId,
  onDeleted,
}: DeleteTransactionButtonProps) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: t('Are you sure?'),
      text: t('This transaction will be deleted permanently.'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: t('Delete'),
      cancelButtonText: t('Cancel'),
    });

    if (!result.isConfirmed) return;

    try {
      setLoading(true);

      await deleteTransaction(transactionId);

      await Swal.fire({
        title: t('Deleted!'),
        text: t('Transaction has been deleted.'),
        icon: 'success',
      });

      onDeleted();
    } catch {
      await Swal.fire({
        title: t('Error'),
        text: t('Failed to delete transaction.'),
        icon: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="danger"
      className={styles.deleteButton}
      onClick={handleDelete}
      loading={loading}
    >
      {t('Delete')}
    </Button>
  );
}

export default DeleteTransactionButton;