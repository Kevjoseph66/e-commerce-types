/**
 * Tipos de cupón de descuento.
 * percentage = descuento porcentual (ej: 20%)
 * fixed = descuento fijo en moneda (ej: $20)
 */
export const CouponType = {
  PERCENTAGE: "percentage",
  FIXED: "fixed",
} as const;

export type CouponType = (typeof CouponType)[keyof typeof CouponType];

/** Labels para UI */
export const COUPON_TYPE_LABELS: Record<CouponType, string> = {
  [CouponType.PERCENTAGE]: "Porcentaje",
  [CouponType.FIXED]: "Monto fijo",
};
