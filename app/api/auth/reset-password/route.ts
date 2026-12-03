import { NextRequest, NextResponse } from "next/server";

import { resetPassword } from "@/services/auth/auth.service";
import { handleApiError } from "@/lib/APIs/api-errors";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const result = await resetPassword(await request.json());
    return NextResponse.json(
      { success: true, message: result.message },
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
