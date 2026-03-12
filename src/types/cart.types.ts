// ─── Cart ────────────────────────────────────────────────────────────────────

/**
 * Carrito completo del usuario.
 * Se almacena en Redis, no en la DB.
 */
export interface Cart {
  userId: string;
  items: CartItem[];
  /** Calculado: suma de todos los items */
  subtotal: number;
  /** Cantidad total de items */
  itemCount: number;
  updatedAt: string;
}

/**
 * Item individual en el carrito.
 * Guarda la referencia al producto y variante + datos snapshot para UI.
 */
export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  /** Datos snapshot para mostrar en UI sin consultar la DB */
  productName: string;
  productSlug: string;
  variantAttributes: Record<string, string>;
  unitPrice: number;
  imageUrl: string | null;
  /** stock disponible (se valida al agregar y al checkout) */
  availableStock: number;
}

/** Payload para POST /cart/items */
export interface AddToCartPayload {
  productId: string;
  variantId: string;
  quantity: number;
}

/** Payload para PATCH /cart/items/:variantId */
export interface UpdateCartItemPayload {
  quantity: number;
}
