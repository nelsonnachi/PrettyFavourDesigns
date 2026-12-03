import { NextRequest, NextResponse } from "next/server";

import { forgotPassword } from "@/services/auth/auth.service";
import { handleApiError } from "@/lib/APIs/api-errors";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    await forgotPassword(await request.json());
    return NextResponse.json(
      {
        success: true,
        message:
          "If an account exists with that email, password reset instructions have been sent.",
      },
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
