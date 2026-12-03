import { z } from "zod";

export const updateHomepageCollectionSchema = z.object({
  productIds: z
    .array(z.string().uuid("Invalid product ID"))
    .max(8, "Choose no more than 8 products")
    .refine((productIds) => new Set(productIds).size === productIds.length, {
      message: "A product can only be selected once",
    }),
});
