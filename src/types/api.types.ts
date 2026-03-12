// ─── Generic API Response Wrappers ───────────────────────────────────────────

/**
 * Respuesta estándar de la API.
 * Todos los endpoints retornan este formato.
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message?: string;
  /** Código de error interno (ej: "INSUFFICIENT_STOCK", "INVALID_COUPON") */
  errorCode?: string;
}

/**
 * Respuesta paginada para listados.
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * Parámetros de paginación que envía el cliente.
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
}

/**
 * Parámetros de ordenamiento.
 */
export interface SortParams {
  sort?: "price_asc" | "price_desc" | "newest" | "oldest" | "name_asc" | "name_desc";
}

// ─── Error Codes ─────────────────────────────────────────────────────────────

/**
 * Códigos de error conocidos que el frontend puede manejar.
 */
export const ErrorCode = {
  // Auth
  INVALID_TOKEN: "INVALID_TOKEN",
  TOKEN_EXPIRED: "TOKEN_EXPIRED",
  UNAUTHORIZED: "UNAUTHORIZED",
  FORBIDDEN: "FORBIDDEN",

  // Products
  PRODUCT_NOT_FOUND: "PRODUCT_NOT_FOUND",
  VARIANT_NOT_FOUND: "VARIANT_NOT_FOUND",

  // Cart
  INSUFFICIENT_STOCK: "INSUFFICIENT_STOCK",
  CART_EMPTY: "CART_EMPTY",

  // Orders
  ORDER_NOT_FOUND: "ORDER_NOT_FOUND",
  INVALID_STATUS_TRANSITION: "INVALID_STATUS_TRANSITION",

  // Coupons
  INVALID_COUPON: "INVALID_COUPON",
  COUPON_EXPIRED: "COUPON_EXPIRED",
  COUPON_MAX_USES: "COUPON_MAX_USES",
  COUPON_MIN_AMOUNT: "COUPON_MIN_AMOUNT",

  // Payments
  PAYMENT_FAILED: "PAYMENT_FAILED",
  PAYMENT_GATEWAY_ERROR: "PAYMENT_GATEWAY_ERROR",
  INVALID_WEBHOOK_SIGNATURE: "INVALID_WEBHOOK_SIGNATURE",

  // General
  VALIDATION_ERROR: "VALIDATION_ERROR",
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode];
