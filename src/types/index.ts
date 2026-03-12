// API
export type {
  ApiResponse,
  PaginatedResponse,
  PaginationParams,
  SortParams,
} from "./api.types";
export { ErrorCode } from "./api.types";
export type { ErrorCode as ErrorCodeType } from "./api.types";

// User
export type {
  User,
  AuthUser,
  SyncUserPayload,
  UpdateProfilePayload,
  Address,
  CreateAddressPayload,
  UpdateAddressPayload,
  ShippingAddressSnapshot,
} from "./user.types";

// Product
export type {
  Category,
  CreateCategoryPayload,
  UpdateCategoryPayload,
  Product,
  ProductDetail,
  ProductListItem,
  ProductVariant,
  ProductImage,
  ProductFilters,
  CreateProductPayload,
  UpdateProductPayload,
  CreateVariantPayload,
  UpdateVariantPayload,
} from "./product.types";

// Cart
export type {
  Cart,
  CartItem,
  AddToCartPayload,
  UpdateCartItemPayload,
} from "./cart.types";

// Order
export type {
  Order,
  OrderDetail,
  OrderListItem,
  OrderItem,
  CheckoutPayload,
  CheckoutResponse,
  UpdateOrderStatusPayload,
} from "./order.types";

// Banner
export type {
  Banner,
  CreateBannerPayload,
  UpdateBannerPayload,
} from "./banner.types";

// Coupon
export type {
  Coupon,
  CreateCouponPayload,
  ValidateCouponResponse,
  ValidateCouponPayload,
} from "./coupon.types";

// Payment
export type {
  R4CreatePaymentPayload,
  R4CreatePaymentResponse,
  R4WebhookPayload,
  PaymentInfo,
} from "./payment.types";

// Wishlist
export type { WishlistItem } from "./wishlist.types";

// Notification
export type { PushNotificationPayload } from "./notification.types";
export { NotificationType } from "./notification.types";

// Storage
export type { UploadImageResponse } from "./storage.types";
