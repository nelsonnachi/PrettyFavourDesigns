ALTER TYPE "payment_method" ADD VALUE 'bank_transfer';--> statement-breakpoint
CREATE TABLE "bank_accounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"bank_name" text NOT NULL,
	"account_name" text NOT NULL,
	"account_number" text NOT NULL,
	"is_active" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bank_accounts_bank_name_check" CHECK (length(trim("bank_name")) > 0),
	CONSTRAINT "bank_accounts_account_name_check" CHECK (length(trim("account_name")) > 0),
	CONSTRAINT "bank_accounts_account_number_check" CHECK (length(trim("account_number")) > 0)
);
--> statement-breakpoint
ALTER TABLE "payments" ADD COLUMN "bank_account_id" uuid;--> statement-breakpoint
ALTER TABLE "payments" ADD COLUMN "bank_name" text;--> statement-breakpoint
ALTER TABLE "payments" ADD COLUMN "account_name" text;--> statement-breakpoint
ALTER TABLE "payments" ADD COLUMN "account_number" text;--> statement-breakpoint
CREATE INDEX "payments_bank_account_idx" ON "payments" ("bank_account_id");--> statement-breakpoint
CREATE INDEX "bank_accounts_active_idx" ON "bank_accounts" ("is_active");--> statement-breakpoint
CREATE UNIQUE INDEX "bank_accounts_one_active_idx" ON "bank_accounts" ("is_active") WHERE "is_active" = true;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_bank_account_id_bank_accounts_id_fkey" FOREIGN KEY ("bank_account_id") REFERENCES "bank_accounts"("id") ON DELETE SET NULL;