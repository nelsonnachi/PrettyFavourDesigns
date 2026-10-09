import type {
  AdminInventoryDetailResponse,
  AdminInventoryQuery,
  AdminInventoryResponse,
} from "./inventory-types";
import {
  readApiError,
  readApiResponse,
} from "@/lib/api/error-message";

// ============================================================
// INVENTORY API
// ============================================================

const INVENTORY_API =
  "/api/admin/inventory";

// ============================================================
// GET INVENTORY
// ============================================================

export async function getAdminInventory(
  query: AdminInventoryQuery,
): Promise<AdminInventoryResponse> {
  const searchParams =
    new URLSearchParams();

  searchParams.set(
    "page",
    String(query.page),
  );

  searchParams.set(
    "limit",
    String(query.limit),
  );

  if (query.search.trim()) {
    searchParams.set(
      "search",
      query.search.trim(),
    );
  }

  searchParams.set(
    "stockStatus",
    query.stockStatus,
  );

  searchParams.set(
    "sort",
    query.sort,
  );

  const queryString =
    searchParams.toString();

  const response = await fetch(
    `${INVENTORY_API}?${queryString}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(await readApiError(response, "Failed to fetch inventory"));
  }

  return readApiResponse<AdminInventoryResponse>(
    response,
    "The server returned an invalid inventory response.",
  );
}

// ============================================================
// GET INVENTORY ITEM
// ============================================================

export async function getAdminInventoryItem(
  id: string,
): Promise<AdminInventoryDetailResponse> {
  const response = await fetch(
    `${INVENTORY_API}/${id}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(
      await readApiError(response, "Failed to fetch inventory item"),
    );
  }

  return readApiResponse<AdminInventoryDetailResponse>(
    response,
    "The server returned an invalid inventory item response.",
  );
}