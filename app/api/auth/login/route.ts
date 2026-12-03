import { NextRequest, NextResponse } from "next/server";

import { loginCustomer } from "@/services/auth/auth.service";
import { handleApiError } from "@/lib/APIs/api-errors";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const user = await loginCustomer(await request.json());
    return NextResponse.json(
      { success: true, message: "Login successful", data: user },
      { status: 200 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
