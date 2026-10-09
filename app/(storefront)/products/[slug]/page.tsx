import type { Metadata } from "next";

import { ProductPageClient } from "./product-page-client";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

/**
 * =========================================================
 * HELPERS
 * =========================================================
 * Turns "black-leather-tote" into "Black Leather Tote".
 */

function formatSlug(slug: string) {
  let decoded = slug;

  try {
    decoded = decodeURIComponent(slug);
  } catch {
    // Malformed URL encoding: fall back to the raw slug.
  }

  return decoded
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * =========================================================
 * PRODUCT PAGE METADATA
 * =========================================================
 */

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const name = formatSlug(slug);

  return {
    title: name,

    description: `Shop the ${name} at SHOPPFD, your all-in-one place for everything bags. Quality, style, and delivery you can trust.`,

    alternates: {
      canonical: `/product/${slug}`,
    },

    openGraph: {
      title: name,
      description: `Shop the ${name} at SHOPPFD.`,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  return <ProductPageClient slug={slug} />;
}