import type {
  AdminUserResponse,
  AdminUsersQuery,
  AdminUsersResponse,
} from "./admin-user-types";
import {
  readApiError,
  readApiResponse,
} from "@/lib/api/error-message";

// ============================================================
// GET ADMIN USERS
// ============================================================

export async function getAdminUsers(
  query: AdminUsersQuery,
): Promise<AdminUsersResponse> {
  const searchParams = new URLSearchParams();

  searchParams.set(
    "page",
    String(query.page),
  );

  searchParams.set(
    "limit",
    String(query.limit),
  );

  searchParams.set(
    "status",
    query.status,
  );

  searchParams.set(
    "role",
    query.role,
  );

  searchParams.set(
    "sort",
    query.sort,
  );

  if (query.search.trim()) {
    searchParams.set(
      "search",
      query.search.trim(),
    );
  }

  const response = await fetch(
    `/api/admin/users?${searchParams.toString()}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        "Failed to fetch users",
      ),
    );
  }

  return readApiResponse<AdminUsersResponse>(
    response,
    "The server returned an invalid users response.",
  );
}

// ============================================================
// GET SINGLE ADMIN USER
// ============================================================

export async function getAdminUser(
  id: string,
): Promise<AdminUserResponse> {
  const response = await fetch(
    `/api/admin/users/${id}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        "Failed to fetch user",
      ),
    );
  }

  return readApiResponse<AdminUserResponse>(
    response,
    "The server returned an invalid user response.",
  );
}