import type { Metadata } from "next";

import { CustomerCarePage } from "@/components/(storefront)/help/customer-care-page";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Find out how SHOPPFD uses cookies to keep essential store features working.",
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiesPage() {
  return (
    <CustomerCarePage
      eyebrow="Site preferences"
      title="Cookie Policy"
      intro="SHOPPFD uses cookies and similar browser storage to keep essential parts of the store working and remember certain preferences."
      sections={[
        {
          title: "Cookies we use",
          paragraphs: [
            "Essential cookies support sign-in and shopping-cart sessions. For example, an account session cookie keeps you signed in, while a guest-cart cookie lets the store remember items in your cart. These are set when you use the related features and expire or are removed according to their purpose.",
            "The site may also store a preference cookie, such as whether the navigation sidebar is open or closed. These cookies support site functionality rather than advertising.",
          ],
        },
        {
          title: "Third-party services",
          paragraphs: [
            "When you use a third-party service such as Paystack to complete a payment, that provider may use its own cookies or similar technologies. Its use of those technologies is covered by the provider's own policies.",
          ],
        },
        {
          title: "Managing cookies",
          paragraphs: [
            "You can review or remove cookies through your browser settings, and most browsers let you block cookies. Blocking essential cookies may prevent sign-in, cart or other store features from working as intended.",
          ],
        },
        {
          title: "Questions",
          paragraphs: [
            "For questions about cookies or how SHOPPFD uses personal information, please contact us through our Contact page.",
          ],
        },
      ]}
    />
  );
}
