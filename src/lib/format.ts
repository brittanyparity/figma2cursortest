export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatMoneyCompact(value: number) {
  if (value >= 1000) {
    return `$${Math.round(value / 1000)}k`;
  }
  return formatMoney(value);
}
