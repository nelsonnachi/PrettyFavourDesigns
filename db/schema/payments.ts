
import {
  pgTable,
  uuid,
  text,
  decimal,
  timestamp,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

import { paymentStatusEnum } from "./enums";

import { orders } from "./orders";
import { bankAccounts } from "./bank-accounts";

export const payments = pgTable(
  "payments",
  {
    id: uuid("id")
      .primaryKey()
      .defaultRandom(),

    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, {
        onDelete: "cascade",
      }),

    // Receiving bank account used for this payment.
    // Nullable to preserve existing payment records.
    bankAccountId: uuid("bank_account_id")
      .references(() => bankAccounts.id, {
        onDelete: "set null",
      }),

    // Snapshot of the receiving account details at checkout.
    // These details remain unchanged if the admin updates the bank account.
    bankName: text("bank_name"),

    accountName: text("account_name"),

    accountNumber: text("account_number"),

    provider: text("provider")
      .notNull()
      .default("paystack"),

    reference: text("reference")
      .notNull()
      .unique(),

    amount: decimal("amount", {
      precision: 12,
      scale: 2,
    }).notNull(),

    currency: text("currency")
      .notNull()
      .default("NGN"),

    status: paymentStatusEnum("status")
      .notNull()
      .default("pending"),

    gatewayResponse: text(
      "gateway_response",
    ),

    paidAt: timestamp("paid_at", {
      withTimezone: true,
    }),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .notNull()
      .defaultNow(),
  },

  (table) => ({
    orderUniqueIdx: uniqueIndex(
      "payments_order_unique_idx",
    ).on(table.orderId),

    orderIdx: index(
      "payments_order_idx",
    ).on(table.orderId),

    statusIdx: index(
      "payments_status_idx",
    ).on(table.status),

    createdAtIdx: index(
      "payments_created_at_idx",
    ).on(table.createdAt),

    bankAccountIdx: index(
      "payments_bank_account_idx",
    ).on(table.bankAccountId),
  }),
);
