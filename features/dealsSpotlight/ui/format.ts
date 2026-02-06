export function formatPriceEUR(value: number) {
  // Intl works in Hermes / JSC in modern React Native; fallback for safety.
  try {
    return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(value);
  } catch {
    return `€${value.toFixed(0)}`;
  }
}


