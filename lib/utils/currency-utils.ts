// lib/utils/currency-utils.ts

export function formatCurrency(
  amount: number,
  currency: 'MAD' | 'AED' | 'EUR' = 'MAD',
  locale = 'fr-MA'
) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}