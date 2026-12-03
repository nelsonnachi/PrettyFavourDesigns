import { and, asc, eq, isNull } from "drizzle-orm";

import { db } from "@/db/drizzle";
import { homepageCollectionItems, products } from "@/db/schema";
import type { PublicProduct } from "@/lib/query/products/product-types";
import { handleApiError } from "@/lib/APIs/api-errors";

export const runtime = "nodejs";

export async function GET() {
  try {
    const selected = await db
      .select({
        productId: homepageCollectionItems.productId,
      })
      .from(homepageCollectionItems)
      .innerJoin(
        products,
        eq(homepageCollectionItems.productId, products.id),
      )
      .where(
        and(
          eq(products.status, "active"),
          isNull(products.deletedAt),
        ),
      )
      .orderBy(asc(homepageCollectionItems.position));

    const data: PublicProduct[] = [];

    for (const item of selected) {
      const product = await db.query.products.findFirst({
        where: {
          id: item.productId,
          status: "active",
          deletedAt: { isNull: true },
        },
        columns: {
          id: true,
          name: true,
          slug: true,
          sku: true,
          description: true,
          categoryId: true,
          price: true,
          compareAtPrice: true,
          status: true,
          isFeatured: true,
          isNewArrival: true,
          isBestSeller: true,
          averageRating: true,
          ratingCount: true,
          soldCount: true,
          metaTitle: true,
          metaDescription: true,
          createdAt: true,
          updatedAt: true,
          costPrice: false,
          deletedAt: false,
        },
        with: {
          category: {
            columns: {
              id: true,
              name: true,
              slug: true,
            },
          },
          images: {
            orderBy: { position: "asc" },
            columns: {
              id: true,
              url: true,
              publicId: false,
              position: true,
              isPrimary: true,
              createdAt: true,
            },
          },
          variants: {
            columns: {
              id: true,
              productId: true,
              colorId: true,
              sku: true,
              stock: true,
              reservedStock: true,
            },
            with: {
              color: true,
            },
          },
        },
      });

      if (!product) continue;
      if (!product.category) {
        throw new Error(
          `Homepage collection product ${product.id} has no category`,
        );
      }

      data.push({
        id: product.id,
        name: product.name,
        slug: product.slug,
        sku: product.sku,
        description: product.description,
        categoryId: product.categoryId,
        category: product.category,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        status: product.status,
        isFeatured: product.isFeatured,
        isNewArrival: product.isNewArrival,
        isBestSeller: product.isBestSeller,
        averageRating: product.averageRating,
        ratingCount: product.ratingCount,
        soldCount: product.soldCount,
        metaTitle: product.metaTitle,
        metaDescription: product.metaDescription,
        images: product.images.map((image) => ({
          ...image,
          createdAt: image.createdAt.toISOString(),
        })),
        variants: product.variants.map((variant) => ({
          id: variant.id,
          productId: variant.productId,
          colorId: variant.colorId,
          sku: variant.sku,
          color: {
            ...variant.color,
            createdAt: variant.color.createdAt.toISOString(),
          },
          availableStock: Math.max(
            variant.stock - variant.reservedStock,
            0,
          ),
          inStock: variant.stock > variant.reservedStock,
        })),
        createdAt: product.createdAt.toISOString(),
        updatedAt: product.updatedAt.toISOString(),
      });
    }

    return Response.json({ success: true, data });
  } catch (error) {
    console.error("GET /api/homepage-collection error:", error);
    return handleApiError(error);
  }
}
