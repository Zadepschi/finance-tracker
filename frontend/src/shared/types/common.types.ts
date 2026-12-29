export type Language = 'ru' | 'en';

export interface SelectOption<T = string> {
  value: T;
  label: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface BaseButtonProps {
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
}