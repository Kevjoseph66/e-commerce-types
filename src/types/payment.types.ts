import type { PaymentStatus } from "../enums/payment-status.enum";

// ─── R4 Payment Gateway Types ────────────────────────────────────────────────

/**
 * Payload que se envía a R4 para iniciar un pago.
 * Estos tipos dependen de la documentación de R4 y pueden necesitar ajuste.
 */
export interface R4CreatePaymentPayload {
  amount: number;
  currency: string;
  orderId: string;
  orderNumber: string;
  description: string;
  callbackUrl: string;
  returnUrl: string;
  customerEmail: string;
  customerName?: string;
}

/** Respuesta de R4 al crear un pago */
export interface R4CreatePaymentResponse {
  transactionId: string;
  paymentUrl: string;
  status: string;
}

/**
 * Payload del webhook que R4 envía cuando el pago se procesa.
 * Ajustar según documentación real de R4.
 */
export interface R4WebhookPayload {
  transactionId: string;
  orderId: string;
  status: "approved" | "declined" | "error";
  amount: number;
  currency: string;
  /** Timestamp de la transacción */
  processedAt: string;
  /** Datos adicionales de R4 */
  metadata?: Record<string, unknown>;
}

// ─── Internal Payment Types ──────────────────────────────────────────────────

/** Estado de pago normalizado (independiente de la pasarela) */
export interface PaymentInfo {
  status: PaymentStatus;
  transactionId: string | null;
  amount: number;
  processedAt: string | null;
}
