import { useMutation, useQueryClient } from "@tanstack/react-query";

import { saveAdminHomepageCollection } from "./homepage-collection-api";
import { homepageCollectionKeys } from "./homepage-collection-queries";

export function useSaveAdminHomepageCollection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveAdminHomepageCollection,
    onSuccess: (response) => {
      queryClient.setQueryData(
        homepageCollectionKeys.admin,
        response,
      );
      queryClient.invalidateQueries({
        queryKey: homepageCollectionKeys.public,
      });
    },
  });
}
