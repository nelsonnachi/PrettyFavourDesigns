import { check, integer, pgTable, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

import { products } from "./products";

export const homepageCollectionItems = pgTable(
  "homepage_collection_items",
  {
    productId: uuid("product_id")
      .primaryKey()
      .references(() => products.id, { onDelete: "cascade" }),

    position: integer("position").notNull(),

    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("homepage_collection_position_unique").on(table.position),
    check(
      "homepage_collection_position_check",
      sql`${table.position} between 1 and 8`,
    ),
  ],
);
