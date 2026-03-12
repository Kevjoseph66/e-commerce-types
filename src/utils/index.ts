export {
  formatPrice,
  parseCurrency,
  calculateDiscount,
  type FormatPriceOptions,
} from "./currency";

export {
  formatDate,
  timeAgo,
  formatOrderDate,
  type FormatDateOptions,
} from "./date";

export { generateSlug, formatOrderNumber } from "./slugify";

export {
  EMAIL_REGEX,
  PHONE_REGEX,
  SLUG_REGEX,
  COUPON_CODE_REGEX,
  SKU_REGEX,
  UUID_REGEX,
  isValidEmail,
  isValidPhone,
  isValidSlug,
  isValidUUID,
  isValidCouponCode,
  isValidSKU,
  sanitizeString,
  truncate,
} from "./validation";
