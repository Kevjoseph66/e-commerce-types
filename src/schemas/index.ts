// Auth
export {
  syncUserSchema,
  updateProfileSchema,
  type SyncUserInput,
  type UpdateProfileInput,
} from "./auth.schema";

// Product / Category / Variant
export {
  createProductSchema,
  updateProductSchema,
  productFiltersSchema,
  createVariantSchema,
  updateVariantSchema,
  createCategorySchema,
  updateCategorySchema,
  type CreateProductInput,
  type UpdateProductInput,
  type ProductFiltersInput,
  type CreateVariantInput,
  type UpdateVariantInput,
  type CreateCategoryInput,
  type UpdateCategoryInput,
} from "./product.schema";

// Cart / Checkout / Orders / Address / Coupon / Banner / Pagination
export {
  addToCartSchema,
  updateCartItemSchema,
  checkoutSchema,
  updateOrderStatusSchema,
  createAddressSchema,
  updateAddressSchema,
  createCouponSchema,
  validateCouponSchema,
  createBannerSchema,
  updateBannerSchema,
  paginationSchema,
  type AddToCartInput,
  type UpdateCartItemInput,
  type CheckoutInput,
  type UpdateOrderStatusInput,
  type CreateAddressInput,
  type UpdateAddressInput,
  type CreateCouponInput,
  type ValidateCouponInput,
  type CreateBannerInput,
  type UpdateBannerInput,
  type PaginationInput,
} from "./order.schema";
