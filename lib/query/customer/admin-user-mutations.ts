import type {
  CreateAdminUserInput,
  CreateAdminUserResponse,
  DeleteAdminUserResponse,
  UpdateAdminUserInput,
  UpdateAdminUserResponse,
} from "./admin-user-types";
import {
  readApiError,
  readApiResponse,
} from "@/lib/api/error-message";

// ============================================================
// CREATE ADMIN USER
// ============================================================

export async function createAdminUser(
  data: CreateAdminUserInput,
): Promise<CreateAdminUserResponse> {
  const response = await fetch(
    "/api/admin/users",
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        "Failed to create user",
      ),
    );
  }

  return readApiResponse<CreateAdminUserResponse>(
    response,
    "The server returned an invalid create-user response.",
  );
}

// ============================================================
// UPDATE ADMIN USER
// ============================================================

export async function updateAdminUser(
  id: string,
  data: UpdateAdminUserInput,
): Promise<UpdateAdminUserResponse> {
  const response = await fetch(
    `/api/admin/users/${id}`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        "Failed to update user",
      ),
    );
  }

  return readApiResponse<UpdateAdminUserResponse>(
    response,
    "The server returned an invalid update-user response.",
  );
}

// ============================================================
// DELETE ADMIN USER
// ============================================================

export async function deleteAdminUser(
  id: string,
): Promise<DeleteAdminUserResponse> {
  const response = await fetch(
    `/api/admin/users/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    },
  );

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        "Failed to delete user",
      ),
    );
  }

  return readApiResponse<DeleteAdminUserResponse>(
    response,
    "The server returned an invalid delete-user response.",
  );
}