export const formatCurrency = (
  value: number,
  language: string,
): string => {
  return new Intl.NumberFormat(
    language === 'ru' ? 'ru-RU' : 'en-US',
    {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    },
  ).format(value);
};