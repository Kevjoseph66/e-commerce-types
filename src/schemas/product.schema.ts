import { z } from "zod";

// ─── Product Schemas ─────────────────────────────────────────────────────────

export const createProductSchema = z.object({
  name: z.string().min(1, "Nombre requerido").max(255),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido")
    .max(255)
    .optional(),
  description: z.string().max(5000).optional(),
  categoryId: z.string().uuid().optional(),
  basePrice: z.number().positive("Precio debe ser positivo"),
  brand: z.string().max(255).optional(),
  tags: z.array(z.string().max(50)).max(20).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const productFiltersSchema = z.object({
  category: z.string().uuid().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  brand: z.string().max(255).optional(),
  featured: z.coerce.boolean().optional(),
  search: z.string().max(255).optional(),
  inStock: z.coerce.boolean().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z
    .enum(["price_asc", "price_desc", "newest", "oldest", "name_asc", "name_desc"])
    .default("newest"),
});

// ─── Variant Schemas ─────────────────────────────────────────────────────────

export const createVariantSchema = z.object({
  productId: z.string().uuid(),
  sku: z
    .string()
    .regex(/^[A-Za-z0-9\-]{3,50}$/, "SKU inválido")
    .max(100),
  attributes: z.record(z.string(), z.string()).refine(
    (attrs) => Object.keys(attrs).length > 0,
    "Al menos un atributo requerido",
  ),
  price: z.number().positive("Precio debe ser positivo"),
  stock: z.number().int().min(0, "Stock no puede ser negativo"),
  imageUrl: z.string().url().max(512).optional(),
});

export const updateVariantSchema = createVariantSchema
  .omit({ productId: true })
  .partial();

// ─── Category Schemas ────────────────────────────────────────────────────────

export const createCategorySchema = z.object({
  name: z.string().min(1, "Nombre requerido").max(255),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug inválido")
    .max(255)
    .optional(),
  description: z.string().max(2000).optional(),
  imageUrl: z.string().url().max(512).optional(),
  parentId: z.string().uuid().optional(),
  sortOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export const updateCategorySchema = createCategorySchema.partial();

// ─── Inferred Types ──────────────────────────────────────────────────────────

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductFiltersInput = z.infer<typeof productFiltersSchema>;
export type CreateVariantInput = z.infer<typeof createVariantSchema>;
export type UpdateVariantInput = z.infer<typeof updateVariantSchema>;
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
