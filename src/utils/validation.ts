// ─── Regex Patterns ──────────────────────────────────────────────────────────

/** Email RFC 5322 simplificado */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Teléfono: permite +, dígitos, espacios, guiones, paréntesis */
export const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;

/** Slug válido: lowercase, dígitos, guiones */
export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Código de cupón: alfanumérico + guiones, uppercase */
export const COUPON_CODE_REGEX = /^[A-Z0-9\-]{3,20}$/;

/** SKU: alfanumérico + guiones */
export const SKU_REGEX = /^[A-Za-z0-9\-]{3,50}$/;

/** UUID v4 */
export const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// ─── Validation Helpers ──────────────────────────────────────────────────────

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}

export function isValidPhone(phone: string): boolean {
  return PHONE_REGEX.test(phone);
}

export function isValidSlug(slug: string): boolean {
  return SLUG_REGEX.test(slug);
}

export function isValidUUID(id: string): boolean {
  return UUID_REGEX.test(id);
}

export function isValidCouponCode(code: string): boolean {
  return COUPON_CODE_REGEX.test(code);
}

export function isValidSKU(sku: string): boolean {
  return SKU_REGEX.test(sku);
}

// ─── Sanitization ────────────────────────────────────────────────────────────

/**
 * Sanitiza un string removiendo HTML tags y caracteres peligrosos.
 * Para uso en inputs de texto libre (notas, descripciones).
 */
export function sanitizeString(input: string): string {
  return input
    .replace(/<[^>]*>/g, "") // strip HTML
    .replace(/[<>]/g, "") // remove remaining angle brackets
    .trim();
}

/**
 * Trunca un string a una longitud máxima con ellipsis.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}
