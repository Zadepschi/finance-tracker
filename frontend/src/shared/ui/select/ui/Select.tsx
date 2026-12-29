import type { SelectHTMLAttributes } from 'react';

import type { SelectOption } from '@/shared/types/common.types';
import styles from './Select.module.scss';

interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label?: string;
  options: SelectOption[];
  error?: string;
  placeholder?: string;
}

function Select({
  label,
  options,
  error,
  placeholder,
  className = '',
  id,
  ...props
}: SelectProps) {
  const selectId = id || props.name;

  return (
    <div className={styles.selectField}>
      {label && (
        <label
          className={styles.label}
          htmlFor={selectId}
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        className={[styles.control, className]
          .filter(Boolean)
          .join(' ')}
        aria-invalid={Boolean(error)}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <span className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default Select;