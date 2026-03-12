/**
 * Estados de un pago procesado por la pasarela (R4 u otra).
 */
export const PaymentStatus = {
  PENDING: "pending",
  PROCESSING: "processing",
  APPROVED: "approved",
  DECLINED: "declined",
  ERROR: "error",
  REFUNDED: "refunded",
} as const;

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];

/** Labels para UI */
export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  [PaymentStatus.PENDING]: "Pendiente",
  [PaymentStatus.PROCESSING]: "Procesando",
  [PaymentStatus.APPROVED]: "Aprobado",
  [PaymentStatus.DECLINED]: "Rechazado",
  [PaymentStatus.ERROR]: "Error",
  [PaymentStatus.REFUNDED]: "Reembolsado",
};
