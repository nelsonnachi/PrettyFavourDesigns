
import {
  pgTable,
  uuid,
  text,
  boolean,
  timestamp,
  index,
  uniqueIndex,
  check,
} from "drizzle-orm/pg-core";

import { sql } from "drizzle-orm";

export const bankAccounts = pgTable(
  "bank_accounts",
  {
    id: uuid("id")
      .primaryKey()
      .defaultRandom(),

    bankName: text("bank_name")
      .notNull(),

    accountName: text("account_name")
      .notNull(),

    // Keep this as text so leading zeroes are preserved.
    accountNumber: text("account_number")
      .notNull(),

    isActive: boolean("is_active")
      .notNull()
      .default(false),

    // Null means the account has not been archived.
    deletedAt: timestamp("deleted_at", {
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
      .defaultNow()
      .$onUpdate(() => new Date()),
  },

  (table) => [
    index("bank_accounts_active_idx").on(table.isActive),

    // The database permits only one active receiving account.
    uniqueIndex("bank_accounts_one_active_idx")
      .on(table.isActive)
      .where(sql`${table.isActive} = true`),

    check(
      "bank_accounts_bank_name_check",
      sql`length(trim(${table.bankName})) > 0`,
    ),

    check(
      "bank_accounts_account_name_check",
      sql`length(trim(${table.accountName})) > 0`,
    ),

    check(
      "bank_accounts_account_number_check",
      sql`length(trim(${table.accountNumber})) > 0`,
    ),
  ],
);
