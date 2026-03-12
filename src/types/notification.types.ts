// ─── Notifications ───────────────────────────────────────────────────────────

/** Payload genérico de notificación push */
export interface PushNotificationPayload {
  title: string;
  body: string;
  /** Data adicional para deep linking */
  data?: {
    /** Pantalla a la que redirigir (ej: "OrderDetail", "ProductDetail") */
    screen?: string;
    /** ID del recurso (ej: orderId, productSlug) */
    resourceId?: string;
    [key: string]: string | undefined;
  };
}

/** Tipos de notificación que el sistema puede enviar */
export const NotificationType = {
  ORDER_CONFIRMED: "order_confirmed",
  ORDER_SHIPPED: "order_shipped",
  ORDER_DELIVERED: "order_delivered",
  PROMOTION: "promotion",
} as const;

export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];
