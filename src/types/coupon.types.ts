import type { CouponType } from "../enums/coupon-type.enum";

// ─── Coupon ──────────────────────────────────────────────────────────────────

export interface Coupon {
  id: string;
  code: string;
  type: CouponType;
  /** 20 = 20% o $20 dependiendo del type */
  value: number;
  minOrderAmount: number;
  maxUses: number | null;
  usedCount: number;
  isActive: boolean;
  expiresAt: string | null;
  createdAt: string;
}

/** Payload para crear cupón (Admin) */
export interface CreateCouponPayload {
  code: string;
  type: CouponType;
  value: number;
  minOrderAmount?: number;
  maxUses?: number;
  isActive?: boolean;
  expiresAt?: string;
}

/** Respuesta de POST /coupons/validate */
export interface ValidateCouponResponse {
  valid: boolean;
  coupon: Pick<Coupon, "code" | "type" | "value" | "minOrderAmount"> | null;
  /** Monto del descuento calculado para el carrito actual */
  discountAmount: number;
  /** Razón si no es válido */
  reason?: string;
}

/** Payload para POST /coupons/validate */
export interface ValidateCouponPayload {
  code: string;
}
