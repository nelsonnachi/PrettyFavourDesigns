import { z } from "zod";

// ============================================================
// CREATE BANK ACCOUNT
// ============================================================

export const createBankAccountSchema = z.object({
  bankName: z
    .string()
    .trim()
    .min(1, "Bank name is required")
    .max(100),

  accountName: z
    .string()
    .trim()
    .min(1, "Account name is required")
    .max(150),

  accountNumber: z
    .string()
    .trim()
    .min(1, "Account number is required")
    .max(50),

  isActive: z.boolean().default(false),
});

// ============================================================
// UPDATE BANK ACCOUNT
// ============================================================

export const updateBankAccountSchema = z
  .object({
    bankName: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .optional(),

    accountName: z
      .string()
      .trim()
      .min(1)
      .max(150)
      .optional(),

    accountNumber: z
      .string()
      .trim()
      .min(1)
      .max(50)
      .optional(),

    isActive: z.boolean().optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field must be provided",
    },
  );

// ============================================================
// BANK ACCOUNT ID
// ============================================================

export const bankAccountIdSchema = z.object({
  id: z.string().uuid("Invalid bank account ID"),
});