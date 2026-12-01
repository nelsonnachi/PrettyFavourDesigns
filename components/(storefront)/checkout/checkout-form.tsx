
"use client";

import { useState } from "react";

import { useCart } from "@/lib/query/cart/cart-queries";
import { useDiscountPreview } from "@/lib/query/discount/discount-hooks";

import type { PaymentMethod } from "@/lib/query/checkout/checkout-types";

import { CheckoutAddressSection } from "./checkout-address-section";
import { CheckoutDiscountCode } from "./checkout-discount-code";
import { CheckoutNotes } from "./checkout-notes";
import { CheckoutPaymentSection } from "./checkout-payment-section";
import { CheckoutSubmitButton } from "./checkout-submit-button";
import { CheckoutSummary } from "./checkout-summary";

export function CheckoutForm() {
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("bank_transfer");

  const [notes, setNotes] = useState("");

  // ============================================================
  // DISCOUNT
  // ============================================================

  const [appliedCode, setAppliedCode] = useState<string | null>(null);

  const { data: cartData } = useCart();

  const subtotal = cartData?.data.subtotal ?? 0;

  const discountPreview = useDiscountPreview(appliedCode, subtotal);

  // Money taken off (0 if there is no valid discount)
  const discountAmount =
    discountPreview.data?.data.discountAmount ?? 0;

  // The message to show if the code is not valid
  const discountError = discountPreview.isError
    ? discountPreview.error instanceof Error
      ? discountPreview.error.message
      : "Unable to apply this discount code."
    : "";

  // Only send the code to checkout if the server said it is valid
  const validDiscountCode = discountPreview.data
    ? appliedCode ?? undefined
    : undefined;

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          {/* ================================================== */}
          {/* LEFT */}
          {/* ================================================== */}

          <div className="min-w-0 space-y-10">
            <CheckoutAddressSection
              selectedAddressId={selectedAddressId}
              onSelectAddress={setSelectedAddressId}
            />

            <CheckoutDiscountCode
              appliedCode={appliedCode}
              isChecking={discountPreview.isFetching}
              errorMessage={discountError}
              onApply={setAppliedCode}
              onRemove={() => setAppliedCode(null)}
            />

            <CheckoutPaymentSection
              paymentMethod={paymentMethod}
              onPaymentMethodChange={setPaymentMethod}
            />

            <CheckoutNotes
              notes={notes}
              onNotesChange={setNotes}
            />

            <CheckoutSubmitButton
              addressId={selectedAddressId}
              paymentMethod={paymentMethod}
              notes={notes}
              discountCode={validDiscountCode}
              isCheckingDiscount={discountPreview.isFetching}
            />
          </div>

          {/* ================================================== */}
          {/* RIGHT */}
          {/* ================================================== */}

          <aside className="min-w-0 lg:sticky lg:top-8 lg:self-start">
            <CheckoutSummary
              appliedCode={appliedCode}
              discountAmount={discountAmount}
            />
          </aside>
        </div>
      </div>
    </section>
  );
}
