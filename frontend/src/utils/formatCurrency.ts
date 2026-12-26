export function formatCurrency(amount: string | number, currency = "AED"): string {
  if (typeof amount === "string" && !/^-?\d+(\.\d+)?$/.test(amount.trim())) {
    return "—";
  }

  const value = Number(amount);
  const code = currency.trim().toUpperCase();
  if (!Number.isFinite(value) || !/^[A-Z]{3}$/.test(code)) return "—";

  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: code,
    currencyDisplay: "code",
  }).format(value);
}
