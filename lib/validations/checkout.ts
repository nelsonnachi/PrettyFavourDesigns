
import { z } from "zod";

export const checkoutSchema = z.object({
  idempotencyKey: z.string().uuid("Invalid checkout idempotency key"),

  addressId: z.string().uuid("Invalid shipping address"),

  // New checkout orders can only use bank transfer.
  paymentMethod: z.literal("bank_transfer"),

  notes: z.string().trim().max(1000).optional(),

  discountCode: z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z
      .string()
      .trim()
      .toUpperCase()
      .max(30, "Discount code is too long")
      .optional(),
  ),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
