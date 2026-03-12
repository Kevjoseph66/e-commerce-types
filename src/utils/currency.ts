/**
 * Opciones para formatear precios.
 */
export interface FormatPriceOptions {
  /** Código de moneda ISO 4217 (default: "USD") */
  currency?: string;
  /** Locale para formato (default: "es-MX") */
  locale?: string;
  /** Mostrar decimales (default: true) */
  showDecimals?: boolean;
}

/**
 * Formatea un número como precio con moneda.
 *
 * @example
 * formatPrice(1500)          // "$1,500.00"
 * formatPrice(1500, { currency: "EUR", locale: "es-ES" }) // "1.500,00 €"
 * formatPrice(99.9, { showDecimals: false }) // "$100"
 */
export function formatPrice(amount: number, options: FormatPriceOptions = {}): string {
  const { currency = "USD", locale = "es-MX", showDecimals = true } = options;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
}

/**
 * Parsea un string de precio a número.
 * Maneja formatos como "$1,500.00", "1.500,00", etc.
 */
export function parseCurrency(value: string): number {
  // Remover todo excepto dígitos, punto y coma
  const cleaned = value.replace(/[^\d.,\-]/g, "");

  // Detectar si usa coma como decimal (formato europeo/latino)
  const hasCommaDecimal = /,\d{1,2}$/.test(cleaned);

  if (hasCommaDecimal) {
    // "1.500,99" → "1500.99"
    return parseFloat(cleaned.replace(/\./g, "").replace(",", "."));
  }

  // "1,500.99" → "1500.99"
  return parseFloat(cleaned.replace(/,/g, ""));
}

/**
 * Calcula el porcentaje de descuento entre precio original y precio actual.
 *
 * @example
 * calculateDiscount(100, 80) // 20 (20% off)
 */
export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  if (originalPrice <= 0) return 0;
  const discount = ((originalPrice - currentPrice) / originalPrice) * 100;
  return Math.round(discount);
}
