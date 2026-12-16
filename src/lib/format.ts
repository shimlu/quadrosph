export function formatPrice(
  price?: number,
  currency = 'PHP',
  fallbackNote?: string
): string {
  if (typeof price === 'number' && Number.isFinite(price) && price > 0) {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  }
  return fallbackNote || 'Made to order — message for a free quote';
}
