import type { Metadata } from "next";

import { GetInTouch } from "@/components/(storefront)/contact/get-in-touch";

/**
 * =========================================================
 * CONTACT PAGE METADATA
 * =========================================================
 */

export const metadata: Metadata = {
  title: "Contact",

  description:
    "Get in touch with SHOPPFD. Reach out with questions about our bags, your order, delivery, or anything else we can help with.",

  keywords: [
    "Contact SHOPPFD",
    "SHOPPFD support",
    "bag store contact",
    "customer service",
    "order enquiries",
  ],

  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <GetInTouch />;
}