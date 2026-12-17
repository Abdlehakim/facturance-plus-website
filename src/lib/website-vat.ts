export const money = new Intl.NumberFormat("fr-FR", {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

export function parseMillimes(input: string) {
  const match = /^(\d{1,9}|\d{1,3}(?:[ \u00a0\u202f]\d{3}){1,2})(?:[.,](\d{0,3}))?$/.exec(input.trim());
  if (!match) return null;
  return Number(match[1].replace(/\s/g, "")) * 1000 + Number((match[2] ?? "").padEnd(3, "0"));
}

export function calculateVat(amount: number, rate: number, fromTtc: boolean) {
  // Round once in millimes and derive the balance from the original amount.
  if (fromTtc) {
    const ht = Math.round((amount * 100) / (100 + rate));
    return { ht, vat: amount - ht, ttc: amount };
  }
  const vat = Math.round((amount * rate) / 100);
  return { ht: amount, vat, ttc: amount + vat };
}
