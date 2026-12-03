import type { ProductStatus, PublicProduct } from "@/lib/query/products/product-types";

export type HomepageCollectionSelectionProduct = {
  id: string;
  name: string;
  slug: string;
  status: ProductStatus;
  deletedAt: string | null;
  position: number;
};

export type HomepageCollectionResponse = {
  success: true;
  data: PublicProduct[];
};

export type AdminHomepageCollectionResponse = {
  success: true;
  data: HomepageCollectionSelectionProduct[];
};

export type SaveHomepageCollectionInput = {
  productIds: string[];
};
