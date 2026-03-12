/**
 * Genera un slug URL-friendly a partir de un string.
 * Maneja caracteres especiales del español (ñ, acentos).
 *
 * @example
 * generateSlug("Camisa de Algodón Orgánico") // "camisa-de-algodon-organico"
 * generateSlug("Niño's T-Shirt #1")          // "ninos-t-shirt-1"
 */
export function generateSlug(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .replace(/ñ/g, "n")
    .replace(/Ñ/g, "n")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove non-alphanumeric
    .replace(/[\s_]+/g, "-") // spaces/underscores to hyphens
    .replace(/-+/g, "-") // collapse multiple hyphens
    .replace(/^-+|-+$/g, ""); // trim hyphens
}

/**
 * Genera un número de orden con formato ORD-YYYY-XXXX
 *
 * @example
 * generateOrderNumber() // "ORD-2026-0001" (con counter real del DB)
 */
export function formatOrderNumber(year: number, sequence: number): string {
  return `ORD-${year}-${String(sequence).padStart(4, "0")}`;
}
