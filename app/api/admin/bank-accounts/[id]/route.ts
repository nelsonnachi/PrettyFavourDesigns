
import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  handleApiError,
} from "@/lib/APIs/api-errors";

import {
  requireAdmin,
} from "@/lib/APIs/auth";

import {
  archiveAdminBankAccount,
  updateAdminBankAccount,
} from "@/lib/APIs/bank-accounts/admin-bank-account.service";

import {
  bankAccountIdSchema,
  updateBankAccountSchema,
} from "@/lib/validations/admin-bank-account";

// ============================================================
// RUNTIME
// ============================================================

export const runtime = "nodejs";

// ============================================================
// UPDATE BANK ACCOUNT - ADMIN
// ============================================================

export async function PATCH(
  request: NextRequest,
  context: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    // 1. Require admin access
    await requireAdmin();

    // 2. Get route parameters
    const params = await context.params;

    // 3. Validate bank account ID
    const { id } = bankAccountIdSchema.parse(params);

    // 4. Read request body
    const body = await request.json();

    // 5. Validate update data
    const data = updateBankAccountSchema.parse(body);

    // 6. Update bank account
    const result = await updateAdminBankAccount(id, data);

    return NextResponse.json({
      success: true,
      message: "Bank account updated successfully",
      data: result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

// ============================================================
// ARCHIVE BANK ACCOUNT - ADMIN
// ============================================================

export async function DELETE(
  _request: NextRequest,
  context: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    // 1. Require admin access
    await requireAdmin();

    // 2. Get route parameters
    const params = await context.params;

    // 3. Validate bank account ID
    const { id } = bankAccountIdSchema.parse(params);

    // 4. Archive bank account
    const result = await archiveAdminBankAccount(id);

    return NextResponse.json({
      success: true,
      message: "Bank account archived successfully",
      data: result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

