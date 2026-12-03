import type { Metadata } from "next";

import { CustomerCarePage } from "@/components/(storefront)/help/customer-care-page";

export const metadata: Metadata = {
  title: "Returns & Exchanges",
  description:
    "Contact SHOPPFD for help with a product issue, return or exchange request.",
  alternates: {
    canonical: "/returns",
  },
};

export default function ReturnsPage() {
  return (
    <CustomerCarePage
      title="Returns & Exchanges"
      intro="Need help with an order? Contact us first so we can understand the issue and confirm the options available for your item."
      sections={[
        {
          title: "Tell us what happened",
          paragraphs: [
            "If your order is damaged, incorrect, or has another product issue, please contact support as soon as you can. Include your order number and a clear description of the issue.",
          ],
          bullets: [
            "Photos of the item and its packaging can help us review the issue.",
            "Keep the item and packaging while support reviews your request.",
          ],
        },
        {
          title: "Before sending an item back",
          paragraphs: [
            "Please contact us before arranging a return or exchange. Our team will confirm whether an option is available and explain the next steps, including any delivery arrangements or costs that apply.",
            "Wait for instructions from support before sending an item. This helps make sure it is sent to the correct place and can be matched to your order.",
          ],
        },
        {
          title: "Refunds and exchanges",
          paragraphs: [
            "Available resolutions depend on the details of the order and the issue. If a refund or exchange is approved, support will confirm the arrangement with you directly.",
            "For a change-of-mind request, contact us before sending anything back so we can explain whether an option is available for your order.",
          ],
        },
      ]}
    />
  );
}
