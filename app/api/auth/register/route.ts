import { NextRequest, NextResponse } from "next/server";

import { registerCustomer } from "@/services/auth/auth.service";
import { handleApiError } from "@/lib/APIs/api-errors";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const user = await registerCustomer(await request.json());
    return NextResponse.json(
      { success: true, message: "Account created successfully", data: user },
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
