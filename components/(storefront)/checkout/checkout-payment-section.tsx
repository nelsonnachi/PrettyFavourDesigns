
"use client";

import { Landmark } from "lucide-react";

import type { PaymentMethod } from "@/lib/query/checkout/checkout-types";

type CheckoutPaymentSectionProps = {
  paymentMethod: PaymentMethod;
  onPaymentMethodChange: (
    method: PaymentMethod,
  ) => void;
};

export function CheckoutPaymentSection({
  paymentMethod,
  onPaymentMethodChange,
}: CheckoutPaymentSectionProps) {
  return (
    <section>
      {/* ================================================== */}
      {/* HEADER */}
      {/* ================================================== */}

      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight">
          Payment method
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Your order will be paid for by bank transfer.
        </p>
      </div>

      {/* ================================================== */}
      {/* BANK TRANSFER */}
      {/* ================================================== */}

      <div className="space-y-4">
        <div
          className="w-full rounded-2xl border border-accent bg-accent/5 p-5 text-left"
        >
          <div className="flex items-start gap-4">
            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent bg-accent">
              <span className="h-2 w-2 rounded-full bg-white" />
            </span>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary">
              <Landmark className="h-5 w-5" />
            </span>

            <span className="min-w-0">
              <span className="block font-medium">
                Bank Transfer
              </span>

              <span className="mt-1 block text-sm leading-5 text-muted-foreground">
                Place your order to receive our bank account
                details. Transfer the exact order amount and
                wait for payment confirmation.
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
