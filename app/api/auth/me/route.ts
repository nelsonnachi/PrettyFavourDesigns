import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth/current-user";
import { handleApiError } from "@/lib/APIs/api-errors";

export const runtime = "nodejs";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, error: "You are not logged in" },
        { status: 401 },
      );
    }

    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    return handleApiError(error);
  }
}
