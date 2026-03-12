import type { OrderStatus } from "../enums/order-status.enum";
import type { ShippingAddressSnapshot } from "./user.types";

// ─── Order ───────────────────────────────────────────────────────────────────

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  status: OrderStatus;
  subtotal: number;
  discount: number;
  total: number;
  shippingAddress: ShippingAddressSnapshot;
  couponCode: string | null;
  r4TransactionId: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Orden con items incluidos.
 * Esto es lo que retorna GET /orders/:id
 */
export interface OrderDetail extends Order {
  items: OrderItem[];
}

/**
 * Orden en listado (más ligera).
 * Esto es lo que retorna GET /orders
 */
export interface OrderListItem {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  total: number;
  /** Cantidad total de items */
  itemCount: number;
  /** Primera imagen para mostrar preview */
  previewImage: string | null;
  createdAt: string;
}

// ─── Order Item ──────────────────────────────────────────────────────────────

/**
 * Item de una orden.
 * Los datos de producto/variante son snapshots al momento de la compra.
 */
export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  variantId: string;
  /** Snapshot: nombre del producto al momento de la compra */
  productName: string;
  /** Snapshot: atributos de la variante (ej: { color: "Rojo", talla: "M" }) */
  variantAttributes: Record<string, string>;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

// ─── Checkout ────────────────────────────────────────────────────────────────

/** Payload para POST /orders/checkout */
export interface CheckoutPayload {
  /** ID de la dirección de envío */
  addressId: string;
  /** Código de cupón (opcional) */
  couponCode?: string;
  /** Notas del cliente (opcional) */
  notes?: string;
}

/** Respuesta del checkout: contiene la URL de pago */
export interface CheckoutResponse {
  orderId: string;
  orderNumber: string;
  /** URL donde redirigir al usuario para pagar (R4) */
  paymentUrl: string;
  total: number;
}

/** Payload para PATCH /admin/orders/:id/status */
export interface UpdateOrderStatusPayload {
  status: OrderStatus;
}
