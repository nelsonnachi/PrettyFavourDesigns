import { useQuery } from "@tanstack/react-query";

import {
  getAdminHomepageCollection,
  getHomepageCollection,
} from "./homepage-collection-api";

export const homepageCollectionKeys = {
  public: ["homepage-collection", "public"] as const,
  admin: ["homepage-collection", "admin"] as const,
};

export function useHomepageCollection() {
  return useQuery({
    queryKey: homepageCollectionKeys.public,
    queryFn: getHomepageCollection,
    staleTime: 0,
  });
}

export function useAdminHomepageCollection() {
  return useQuery({
    queryKey: homepageCollectionKeys.admin,
    queryFn: getAdminHomepageCollection,
    staleTime: 60 * 1000,
  });
}
