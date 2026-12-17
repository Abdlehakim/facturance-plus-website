const units = [
  "zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit",
  "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize",
];
const tens = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"];

function belowHundred(value: number): string {
  if (value < 17) return units[value];
  if (value < 20) return `dix-${units[value - 10]}`;
  if (value === 71) return "soixante et onze";
  if (value === 80) return "quatre-vingts";
  if (value > 80) return `quatre-vingt-${belowHundred(value - 80)}`;
  if (value >= 70) return `soixante-${belowHundred(value - 60)}`;
  const base = tens[Math.floor(value / 10)];
  const rest = value % 10;
  if (!rest) return base;
  return rest === 1 ? `${base} et un` : `${base}-${units[rest]}`;
}

function group(value: number): string {
  if (value < 100) return belowHundred(value);
  const hundreds = Math.floor(value / 100);
  const base = hundreds === 1 ? "cent" : `${units[hundreds]} cent`;
  const rest = value % 100;
  if (rest) return `${base} ${belowHundred(rest)}`;
  return hundreds === 1 ? base : base + "s";
}

function integerInWords(value: number) {
  const millions = Math.floor(value / 1_000_000);
  const thousands = Math.floor(value / 1000) % 1000;
  const remainder = value % 1000;
  const parts = [];
  if (millions) parts.push(`${group(millions)} million${millions > 1 ? "s" : ""}`);
  if (thousands) {
    // Cent and vingt lose their plural before mille, but retain it before million.
    const prefix = group(thousands).replace(/(cent|vingt)s$/, "$1");
    parts.push(thousands === 1 ? "mille" : `${prefix} mille`);
  }
  if (remainder) parts.push(group(remainder));
  return parts.join(" ");
}

/** Input from parseMillimes, up to 999 999 999,999 TND. */
export function amountInWords(amount: number) {
  if (amount === 0) return "Zéro dinar tunisien";
  const dinars = Math.floor(amount / 1000);
  const millimes = amount % 1000;
  const parts = [];
  if (dinars) {
    const currency = dinars === 1 ? "dinar tunisien" : "dinars tunisiens";
    const connector = dinars % 1_000_000 === 0 ? " de " : " ";
    parts.push(integerInWords(dinars) + connector + currency);
  }
  if (millimes) parts.push(`${group(millimes)} millime${millimes > 1 ? "s" : ""}`);
  const text = parts.join(" et ");
  return text[0].toUpperCase() + text.slice(1);
}
