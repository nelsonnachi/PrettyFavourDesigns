
import "server-only";

import {
  desc,
  eq,
  isNull,
} from "drizzle-orm";

import { db } from "@/db/drizzle";

import { bankAccounts } from "@/db/schema/bank-accounts";

import { ApiError } from "@/lib/APIs/api-errors";

import {
  createBankAccountSchema,
  updateBankAccountSchema,
} from "@/lib/validations/admin-bank-account";

import { z } from "zod";

// ============================================================
// TYPES
// ============================================================

type CreateBankAccountInput = z.infer<
  typeof createBankAccountSchema
>;

type UpdateBankAccountInput = z.infer<
  typeof updateBankAccountSchema
>;

// ============================================================
// GET ALL NON-ARCHIVED BANK ACCOUNTS
// ============================================================

export async function getAdminBankAccounts() {
  const result = await db
    .select()
    .from(bankAccounts)
    .where(isNull(bankAccounts.deletedAt))
    .orderBy(
      desc(bankAccounts.isActive),
      desc(bankAccounts.createdAt),
    );

  return result;
}

// ============================================================
// CREATE BANK ACCOUNT
// ============================================================

export async function createAdminBankAccount(
  data: CreateBankAccountInput,
) {
  return db.transaction(async (tx) => {
    if (data.isActive) {
      await tx
        .update(bankAccounts)
        .set({
          isActive: false,
          updatedAt: new Date(),
        })
        .where(eq(bankAccounts.isActive, true));
    }

    const result = await tx
      .insert(bankAccounts)
      .values({
        bankName: data.bankName,
        accountName: data.accountName,
        accountNumber: data.accountNumber,
        isActive: data.isActive,
      })
      .returning();

    return result[0];
  });
}

// ============================================================
// UPDATE BANK ACCOUNT
// ============================================================

export async function updateAdminBankAccount(
  id: string,
  data: UpdateBankAccountInput,
) {
  return db.transaction(async (tx) => {
    const existingResult = await tx
      .select()
      .from(bankAccounts)
      .where(eq(bankAccounts.id, id))
      .limit(1);

    const existingAccount = existingResult[0];

    if (
      !existingAccount ||
      existingAccount.deletedAt !== null
    ) {
      throw new ApiError(
        "Bank account not found",
        404,
      );
    }

    if (data.isActive === true) {
      await tx
        .update(bankAccounts)
        .set({
          isActive: false,
          updatedAt: new Date(),
        })
        .where(eq(bankAccounts.isActive, true));
    }

    const result = await tx
      .update(bankAccounts)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(bankAccounts.id, id))
      .returning();

    return result[0];
  });
}

// ============================================================
// ARCHIVE BANK ACCOUNT (SOFT DELETE)
// ============================================================

export async function archiveAdminBankAccount(
  id: string,
) {
  return db.transaction(async (tx) => {
    const existingResult = await tx
      .select()
      .from(bankAccounts)
      .where(eq(bankAccounts.id, id))
      .limit(1);

    const existingAccount = existingResult[0];

    if (
      !existingAccount ||
      existingAccount.deletedAt !== null
    ) {
      throw new ApiError(
        "Bank account not found",
        404,
      );
    }

    const now = new Date();

    const result = await tx
      .update(bankAccounts)
      .set({
        isActive: false,
        deletedAt: now,
        updatedAt: now,
      })
      .where(eq(bankAccounts.id, id))
      .returning();

    return result[0];
  });
}
