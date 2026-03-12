import type { ProductListItem } from "./product.types";

// ─── Wishlist ────────────────────────────────────────────────────────────────

export interface WishlistItem {
  id: string;
  userId: string;
  productId: string;
  createdAt: string;
  /** Producto asociado (cuando se pide con detalle) */
  product?: ProductListItem;
}
