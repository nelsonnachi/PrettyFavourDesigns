CREATE TABLE "homepage_collection_items" (
	"product_id" uuid PRIMARY KEY,
	"position" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "homepage_collection_position_check" CHECK ("position" between 1 and 8)
);
--> statement-breakpoint
CREATE UNIQUE INDEX "homepage_collection_position_unique" ON "homepage_collection_items" ("position");--> statement-breakpoint
ALTER TABLE "homepage_collection_items" ADD CONSTRAINT "homepage_collection_items_product_id_products_id_fkey" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE CASCADE;--> statement-breakpoint
WITH existing_featured AS (
	SELECT
		"id",
		row_number() OVER (ORDER BY "created_at" DESC, "id") AS "position"
	FROM "products"
	WHERE "is_featured" = true
		AND "status" = 'active'
		AND "deleted_at" IS NULL
	ORDER BY "created_at" DESC, "id"
	LIMIT 8
)
INSERT INTO "homepage_collection_items" ("product_id", "position")
SELECT "id", "position"::integer
FROM existing_featured;