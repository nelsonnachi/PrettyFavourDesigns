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
  createAdminBankAccount,
  getAdminBankAccounts,
} from "@/lib/APIs/bank-accounts/admin-bank-account.service";

import {
  createBankAccountSchema,
} from "@/lib/validations/admin-bank-account";

// ============================================================
// RUNTIME
// ============================================================

export const runtime = "nodejs";

// ============================================================
// GET ALL BANK ACCOUNTS - ADMIN
// ============================================================

export async function GET() {
  try {
    // 1. Require admin access

    await requireAdmin();

    // 2. Retrieve bank accounts

    const result = await getAdminBankAccounts();

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

// ============================================================
// CREATE BANK ACCOUNT - ADMIN
// ============================================================

export async function POST(
  request: NextRequest,
) {
  try {
    // 1. Require admin access

    await requireAdmin();

    // 2. Read request body

    const body = await request.json();

    // 3. Validate request body

    const data = createBankAccountSchema.parse(body);

    // 4. Create bank account

    const result = await createAdminBankAccount(data);

    return NextResponse.json(
      {
        success: true,
        message: "Bank account created successfully",
        data: result,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    return handleApiError(error);
  }
}