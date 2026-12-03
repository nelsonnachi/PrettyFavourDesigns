"use client";

import { ArrowDown, ArrowUp, Check, Search, X } from "lucide-react";
import { useState } from "react";

import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { useAdminProducts } from "@/lib/query/products/product-queries";
import type { AdminProduct } from "@/lib/query/products/product-types";
import {
  useAdminHomepageCollection,
} from "@/lib/query/homepage-collection/homepage-collection-queries";
import {
  useSaveAdminHomepageCollection,
} from "@/lib/query/homepage-collection/homepage-collection-mutations";
import type {
  HomepageCollectionSelectionProduct,
} from "@/lib/query/homepage-collection/homepage-collection-types";

const COLLECTION_LIMIT = 8;

function toSelectionProduct(
  product: Pick<AdminProduct, "id" | "name" | "slug" | "status" | "deletedAt">,
): HomepageCollectionSelectionProduct {
  return {
    ...product,
    position: 0,
  };
}

export function HomepageCollectionPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [draft, setDraft] = useState<
    HomepageCollectionSelectionProduct[] | null
  >(null);

  const selectionQuery = useAdminHomepageCollection();
  const productsQuery = useAdminProducts({
    status: "active",
    search: search.trim() || undefined,
    page,
    limit: 12,
    sort: "newest",
  });
  const saveMutation = useSaveAdminHomepageCollection();

  const savedSelection = selectionQuery.data?.data ?? [];
  const selection = draft ?? savedSelection;
  const products = productsQuery.data?.data ?? [];
  const pagination = productsQuery.data?.pagination;
  const selectedIds = new Set(selection.map((product) => product.id));
  const hasUnavailableSelection = selection.some(
    (product) => product.status !== "active" || product.deletedAt !== null,
  );
  const isDirty =
    draft !== null &&
    (draft.length !== savedSelection.length ||
      draft.some((product, index) => product.id !== savedSelection[index]?.id));

  function toggleProduct(
    product: Pick<
      AdminProduct,
      "id" | "name" | "slug" | "status" | "deletedAt"
    >,
  ) {
    if (selectedIds.has(product.id)) {
      setDraft(selection.filter((item) => item.id !== product.id));
      return;
    }

    if (selection.length >= COLLECTION_LIMIT) return;

    setDraft([...selection, toSelectionProduct(product)]);
  }

  function moveProduct(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= selection.length) return;

    const next = [...selection];
    [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
    setDraft(next);
  }

  function saveSelection() {
    saveMutation.mutate(
      { productIds: selection.map((product) => product.id) },
      {
        onSuccess: (response) => setDraft(response.data),
      },
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Homepage Collection"
        description="Choose up to 8 active products and arrange them in the order they appear on the homepage."
      />

      {selectionQuery.isError && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Could not load the saved homepage collection: {selectionQuery.error.message}
        </div>
      )}

      {saveMutation.isError && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          Could not save the homepage collection: {saveMutation.error.message}
        </div>
      )}

      {saveMutation.isSuccess && !isDirty && (
        <div role="status" className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          Homepage collection saved.
        </div>
      )}

      <section className="rounded-2xl border bg-card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Selected products</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {selection.length} of {COLLECTION_LIMIT} selected. Use the arrows to set display order.
            </p>
          </div>

          <button
            type="button"
            onClick={saveSelection}
            disabled={
              saveMutation.isPending ||
              selectionQuery.isLoading ||
              selectionQuery.isError ||
              hasUnavailableSelection ||
              !isDirty
            }
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Check className="size-4" />
            {saveMutation.isPending ? "Saving..." : "Save collection"}
          </button>
        </div>

        {hasUnavailableSelection && (
          <p role="alert" className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            Remove products that are no longer active before saving.
          </p>
        )}

        {selectionQuery.isLoading ? (
          <p className="mt-5 text-sm text-muted-foreground">Loading saved selection...</p>
        ) : selection.length === 0 ? (
          <p className="mt-5 rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
            No products selected yet. Add products below.
          </p>
        ) : (
          <ol className="mt-5 space-y-2">
            {selection.map((product, index) => {
              const unavailable =
                product.status !== "active" || product.deletedAt !== null;

              return (
                <li
                  key={product.id}
                  className="flex items-center gap-3 rounded-xl border p-3"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{product.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {product.slug}
                      {unavailable ? ` · ${product.deletedAt ? "Deleted" : product.status}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => moveProduct(index, -1)}
                    disabled={index === 0}
                    aria-label={`Move ${product.name} up`}
                    className="flex size-9 items-center justify-center rounded-lg border hover:bg-muted disabled:opacity-40"
                  >
                    <ArrowUp className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveProduct(index, 1)}
                    disabled={index === selection.length - 1}
                    aria-label={`Move ${product.name} down`}
                    className="flex size-9 items-center justify-center rounded-lg border hover:bg-muted disabled:opacity-40"
                  >
                    <ArrowDown className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleProduct(product)}
                    aria-label={`Remove ${product.name}`}
                    className="flex size-9 items-center justify-center rounded-lg border text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <X className="size-4" />
                  </button>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section className="space-y-4 rounded-2xl border bg-card p-5">
        <div>
          <h2 className="text-lg font-semibold">Add products</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Only active products can be added. Search by product name or SKU.
          </p>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search active products..."
            aria-label="Search active products"
            className="h-11 w-full rounded-xl border bg-background pl-10 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/15"
          />
        </div>

        {productsQuery.isError && (
          <p role="alert" className="text-sm text-red-700">
            Could not load products: {productsQuery.error.message}
          </p>
        )}

        {productsQuery.isLoading ? (
          <p className="text-sm text-muted-foreground">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">
            No active products match this search.
          </p>
        ) : (
          <ul className="divide-y rounded-xl border">
            {products.map((product) => {
              const isSelected = selectedIds.has(product.id);
              const isAtLimit = selection.length >= COLLECTION_LIMIT;

              return (
                <li key={product.id} className="flex items-center gap-3 p-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{product.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {product.sku} · {product.slug}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleProduct(product)}
                    disabled={!isSelected && isAtLimit}
                    aria-pressed={isSelected}
                    className="inline-flex h-9 min-w-24 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSelected ? (
                      <>
                        <Check className="size-4" />
                        Selected
                      </>
                    ) : (
                      "Add"
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => current - 1)}
                disabled={page <= 1}
                className="rounded-lg border px-3 py-2 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage((current) => current + 1)}
                disabled={page >= pagination.totalPages}
                className="rounded-lg border px-3 py-2 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
