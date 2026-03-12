// ─── Category ────────────────────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
  /** Subcategorías (solo cuando se pide el árbol completo) */
  children?: Category[];
}

/** Payload para crear categoría (Admin) */
export interface CreateCategoryPayload {
  name: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  parentId?: string;
  sortOrder?: number;
  isActive?: boolean;
}

export type UpdateCategoryPayload = Partial<CreateCategoryPayload>;

// ─── Product ─────────────────────────────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  categoryId: string | null;
  basePrice: number;
  brand: string | null;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Producto con todas sus relaciones cargadas.
 * Esto es lo que retorna GET /products/:slug
 */
export interface ProductDetail extends Product {
  category: Pick<Category, "id" | "name" | "slug"> | null;
  images: ProductImage[];
  variants: ProductVariant[];
}

/**
 * Producto en listado (más ligero, sin variantes completas).
 * Esto es lo que retorna GET /products (listado)
 */
export interface ProductListItem {
  id: string;
  name: string;
  slug: string;
  basePrice: number;
  brand: string | null;
  isFeatured: boolean;
  /** Primera imagen (thumbnail) */
  primaryImage: string | null;
  /** Precio más bajo entre las variantes */
  minPrice: number;
  /** Precio más alto (para mostrar rango si aplica) */
  maxPrice: number;
  /** Si tiene stock en al menos una variante */
  inStock: boolean;
  /** Nombre de la categoría */
  categoryName: string | null;
}

// ─── Product Variant ─────────────────────────────────────────────────────────

export interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  /** { color: "Rojo", talla: "M" } */
  attributes: Record<string, string>;
  price: number;
  stock: number;
  imageUrl: string | null;
}

// ─── Product Image ───────────────────────────────────────────────────────────

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  sortOrder: number;
  isPrimary: boolean;
}

// ─── Product Filters (query params para GET /products) ───────────────────────

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  featured?: boolean;
  search?: string;
  inStock?: boolean;
  tags?: string[];
}

// ─── Admin Payloads ──────────────────────────────────────────────────────────

export interface CreateProductPayload {
  name: string;
  slug?: string;
  description?: string;
  categoryId?: string;
  basePrice: number;
  brand?: string;
  tags?: string[];
  isActive?: boolean;
  isFeatured?: boolean;
}

export type UpdateProductPayload = Partial<CreateProductPayload>;

export interface CreateVariantPayload {
  productId: string;
  sku: string;
  attributes: Record<string, string>;
  price: number;
  stock: number;
  imageUrl?: string;
}

export type UpdateVariantPayload = Partial<Omit<CreateVariantPayload, "productId">>;
