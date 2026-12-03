import { pgEnum } from "drizzle-orm/pg-core";

// User roles
export const userRoleEnum = pgEnum("user_role", [
  "customer",
  "admin",
  "super_admin",
]);

// User account status
export const userStatusEnum = pgEnum("user_status", [
  "active",
  "inactive",
  "suspended",
]);

// Authentication token types
export const authTokenTypeEnum = pgEnum("auth_token_type", [
  "email_verification",
  "password_reset",
]);

// ============================================================
// PRODUCTS
// ============================================================

export const productStatusEnum = pgEnum(
  "product_status",
  [
    "draft",
    "active",
    "out_of_stock",
    "archived",
  ],
);

// ============================================================
// ORDERS
// ============================================================

export const orderStatusEnum = pgEnum(
  "order_status",
  [
    "pending",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ],
);

// ============================================================
// PAYMENTS
// ============================================================

export const paymentStatusEnum = pgEnum(
  "payment_status",
  [
    "pending",
    "paid",
    "failed",
    "refunded",
    "partially_refunded",
  ],
);

export const paymentMethodEnum = pgEnum(
  "payment_method",
  [
    "paystack",
    "cash_on_delivery",
    "bank_transfer",
  ],
);

// ============================================================
// REFUNDS
// ============================================================

export const refundStatusEnum = pgEnum(
  "refund_status",
  [
    "pending",
    "processing",
    "processed",
    "failed",
  ],
);

// ============================================================
// ANNOUNCEMENTS
// ============================================================

export const announcementTypeEnum = pgEnum(
  "announcement_type",
  [
    "general",
    "sale",
    "event",
    "class",
  ],
);

// ============================================================
// DISCOUNTS
// ============================================================

export const discountTypeEnum = pgEnum(
  "discount_type",
  [
    "percentage",
    "fixed",
  ],
);

export const discountAppliesToEnum = pgEnum(
  "discount_applies_to",
  [
    "order",
    "products",
    "categories",
  ],
);

export const discountEligibilityEnum = pgEnum(
  "discount_eligibility",
  [
    "all",
    "specific_customers",
  ],
);