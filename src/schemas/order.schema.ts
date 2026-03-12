import { z } from "zod";

// ─── Cart Schemas ────────────────────────────────────────────────────────────

export const addToCartSchema = z.object({
  productId: z.string().uuid(),
  variantId: z.string().uuid(),
  quantity: z.number().int().min(1, "Mínimo 1").max(99, "Máximo 99"),
});

export const updateCartItemSchema = z.object({
  quantity: z.number().int().min(1, "Mínimo 1").max(99, "Máximo 99"),
});

// ─── Checkout Schema ─────────────────────────────────────────────────────────

export const checkoutSchema = z.object({
  addressId: z.string().uuid("Dirección de envío requerida"),
  couponCode: z
    .string()
    .regex(/^[A-Z0-9\-]{3,20}$/, "Código de cupón inválido")
    .optional(),
  notes: z.string().max(500).optional(),
});

// ─── Order Admin Schema ──────────────────────────────────────────────────────

export const updateOrderStatusSchema = z.object({
  status: z.enum([
    "pending",
    "confirmed",
    "preparing",
    "shipped",
    "delivered",
    "cancelled",
  ]),
});

// ─── Address Schemas ─────────────────────────────────────────────────────────

export const createAddressSchema = z.object({
  label: z.string().max(100).optional(),
  recipientName: z.string().min(2, "Nombre requerido").max(255),
  phone: z.string().min(7).max(30).optional(),
  state: z.string().min(1, "Estado requerido").max(100),
  city: z.string().min(1, "Ciudad requerida").max(100),
  addressLine1: z.string().min(1, "Dirección requerida").max(255),
  addressLine2: z.string().max(255).optional(),
  zipCode: z.string().max(20).optional(),
  isDefault: z.boolean().optional(),
});

export const updateAddressSchema = createAddressSchema.partial();

// ─── Coupon Schemas ──────────────────────────────────────────────────────────

export const createCouponSchema = z.object({
  code: z
    .string()
    .regex(/^[A-Z0-9\-]{3,20}$/, "Código inválido (solo mayúsculas, números, guiones)")
    .max(50),
  type: z.enum(["percentage", "fixed"]),
  value: z.number().positive("Valor debe ser positivo"),
  minOrderAmount: z.number().min(0).optional(),
  maxUses: z.number().int().positive().optional(),
  isActive: z.boolean().optional(),
  expiresAt: z.string().datetime().optional(),
});

export const validateCouponSchema = z.object({
  code: z.string().min(1, "Código requerido").max(50),
});

// ─── Banner Schemas ──────────────────────────────────────────────────────────

export const createBannerSchema = z.object({
  title: z.string().max(255).optional(),
  imageUrlWeb: z.string().url().max(512),
  imageUrlMobile: z.string().url().max(512).optional(),
  linkUrl: z.string().url().max(512).optional(),
  sortOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
  startsAt: z.string().datetime().optional(),
  endsAt: z.string().datetime().optional(),
});

export const updateBannerSchema = createBannerSchema.partial();

// ─── Pagination Schema (reutilizable) ────────────────────────────────────────

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

// ─── Inferred Types ──────────────────────────────────────────────────────────

export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type UpdateCartItemInput = z.infer<typeof updateCartItemSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
export type CreateAddressInput = z.infer<typeof createAddressSchema>;
export type UpdateAddressInput = z.infer<typeof updateAddressSchema>;
export type CreateCouponInput = z.infer<typeof createCouponSchema>;
export type ValidateCouponInput = z.infer<typeof validateCouponSchema>;
export type CreateBannerInput = z.infer<typeof createBannerSchema>;
export type UpdateBannerInput = z.infer<typeof updateBannerSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
