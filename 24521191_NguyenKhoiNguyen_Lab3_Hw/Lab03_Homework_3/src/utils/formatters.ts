export const vndFormatter = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
});

export function formatVndCurrency(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) {
    return '0 ₫';
  }
  return vndFormatter.format(amount);
}

export function formatCountdown(ms: number): {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalSeconds: number;
} {
  const safeMs = Math.max(0, Math.floor(ms));
  const totalSeconds = Math.floor(safeMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    totalSeconds,
  };
}

export function validateStock(stock: number): boolean {
  return Number.isInteger(stock) && stock >= 0;
}

export function validatePrice(price: number): boolean {
  return Number.isFinite(price) && price >= 0;
}
