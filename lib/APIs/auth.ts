import { getCurrentUser } from "@/lib/auth/current-user";
import { ApiError } from "@/lib/APIs/api-errors";

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) {
    throw new ApiError("Authentication required", 401);
  }

  return user;
}

export async function getOptionalUser() {
  return getCurrentUser();
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== "admin" && user.role !== "super_admin") {
    throw new ApiError("Admin access required", 403);
  }

  return user;
}

export async function requireSuperAdmin() {
  const user = await requireUser();

  if (user.role !== "super_admin") {
    throw new ApiError("Super admin access required", 403);
  }

  return user;
}
