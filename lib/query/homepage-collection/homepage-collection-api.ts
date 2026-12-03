import { apiClient } from "@/lib/api/client";
import type {
  AdminHomepageCollectionResponse,
  HomepageCollectionResponse,
  SaveHomepageCollectionInput,
} from "./homepage-collection-types";

export function getHomepageCollection() {
  return apiClient<HomepageCollectionResponse>("/api/homepage-collection");
}

export function getAdminHomepageCollection() {
  return apiClient<AdminHomepageCollectionResponse>(
    "/api/admin/homepage-collection",
  );
}

export function saveAdminHomepageCollection(
  input: SaveHomepageCollectionInput,
) {
  return apiClient<AdminHomepageCollectionResponse>(
    "/api/admin/homepage-collection",
    {
      method: "PUT",
      body: JSON.stringify(input),
    },
  );
}
