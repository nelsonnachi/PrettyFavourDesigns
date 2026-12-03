import type { Metadata } from "next";

import { CustomerCarePage } from "@/components/(storefront)/help/customer-care-page";

export const metadata: Metadata = {
  title: "Shipping & Delivery",
  description:
    "Learn how SHOPPFD confirms delivery availability, fees and order updates.",
  alternates: {
    canonical: "/shipping",
  },
};

export default function ShippingPage() {
  return (
    <CustomerCarePage
      title="Shipping & Delivery"
      intro="We want your order to reach you smoothly. SHOPPFD is based in Nigeria, and delivery arrangements are confirmed with you using the location provided for your order."
      sections={[
        {
          title: "Delivery fees",
          paragraphs: [
            "The delivery fee is not included in the total shown at checkout. After you place an order, our team will contact you to confirm the fee based on your delivery location.",
            "Please wait for the delivery fee and arrangements to be confirmed before treating the checkout total as the complete amount due.",
          ],
        },
        {
          title: "Delivery areas and timing",
          paragraphs: [
            "Delivery availability and the estimated timing depend on your address. We do not display a fixed delivery timeframe at checkout, so our team will confirm an estimate when discussing your order.",
            "Enter a complete address and a reachable phone number at checkout to help us confirm the delivery details.",
          ],
        },
        {
          title: "After you place an order",
          paragraphs: [
            "Keep your order number handy and watch for a call or message from SHOPPFD about delivery. If you need to correct your address or have a question, contact support as soon as possible and include your order number.",
            "If you have not received a delivery update, contact us and we will help check the status of your order.",
          ],
        },
      ]}
    />
  );
}
