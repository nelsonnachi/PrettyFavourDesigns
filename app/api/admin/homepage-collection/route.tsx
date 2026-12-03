import { NextRequest } from "next/server";
import { and, asc, eq, inArray, isNull } from "drizzle-orm";

import { db } from "@/db/drizzle";
import { homepageCollectionItems, products } from "@/db/schema";
import { ApiError, handleApiError } from "@/lib/APIs/api-errors";
import { requireAdmin } from "@/lib/APIs/auth";
import { updateHomepageCollectionSchema } from "@/lib/validations/homepage-collection";

export const runtime = "nodejs";

export async function GET() {
  try {
    await requireAdmin();

    const selected = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        status: products.status,
        deletedAt: products.deletedAt,
        position: homepageCollectionItems.position,
      })
      .from(homepageCollectionItems)
      .innerJoin(
        products,
        eq(homepageCollectionItems.productId, products.id),
      )
      .orderBy(asc(homepageCollectionItems.position));

    return Response.json({ success: true, data: selected });
  } catch (error) {
    console.error("GET /api/admin/homepage-collection error:", error);
    return handleApiError(error);
  }
}

export async function PUT(req: NextRequest) {
  try {
    await requireAdmin();

    const { productIds } = updateHomepageCollectionSchema.parse(
      await req.json(),
    );

    const availableProducts =
      productIds.length > 0
        ? await db
            .select({
              id: products.id,
              name: products.name,
              slug: products.slug,
              status: products.status,
              deletedAt: products.deletedAt,
            })
            .from(products)
            .where(
              and(
                inArray(products.id, productIds),
                eq(products.status, "active"),
                isNull(products.deletedAt),
              ),
            )
        : [];

    if (availableProducts.length !== productIds.length) {
      throw new ApiError(
        "Only active, non-deleted products can be added to the homepage collection.",
        422,
      );
    }

    const productById = new Map(
      availableProducts.map((product) => [product.id, product]),
    );
    const data = productIds.map((id, index) => {
      const product = productById.get(id);
      if (!product) {
        throw new ApiError(
          "A selected product is no longer available.",
          422,
        );
      }

      return { ...product, position: index + 1 };
    });

    await db.transaction(async (tx) => {
      await tx.delete(homepageCollectionItems);

      if (productIds.length > 0) {
        await tx.insert(homepageCollectionItems).values(
          productIds.map((productId, index) => ({
            productId,
            position: index + 1,
          })),
        );
      }
    });

    return Response.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("PUT /api/admin/homepage-collection error:", error);
    return handleApiError(error);
  }
}
