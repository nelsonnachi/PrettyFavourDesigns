import { NextResponse } from "next/server";

import { logoutCustomer } from "@/services/auth/auth.service";
import { handleApiError } from "@/lib/APIs/api-errors";

export const runtime = "nodejs";

export async function POST() {
  try {
    await logoutCustomer();
    return NextResponse.json(
      { success: true, message: "Logout successful" },
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
