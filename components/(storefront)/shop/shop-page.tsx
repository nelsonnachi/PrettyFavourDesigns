"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { ProductCard } from "@/components/(storefront)/products/product-card";
import { ShopFilters, type ShopFiltersState } from "./shop-filters";
import { ShopToolbar } from "./shop-toolbar";
import { useProducts } from "@/lib/query/products/product-queries";

const DEFAULT_FILTERS: ShopFiltersState = {
  search: "",
  categoryId: undefined,
  colorId: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  inStock: undefined,
  isFeatured: undefined,
  isNewArrival: undefined,
  isBestSeller: undefined,
  sort: "newest",
  page: 1,
  limit: 12,
};

const productGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const productItemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut" as const,
    },
  },
};

export function ShopPage() {
  const [filters, setFilters] =
    useState<ShopFiltersState>(DEFAULT_FILTERS);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  // GET PRODUCTS FROM THE REAL API
  const {
    data: productsResponse,
    isPending,
    isFetching,
    isError,
  } = useProducts(filters);

  // REAL API DATA
  const products = productsResponse?.data ?? [];
  const totalProducts = productsResponse?.pagination.total ?? 0;

  // RESET FILTERS
  function resetFilters() {
    setFilters({ ...DEFAULT_FILTERS });
  }

  return (
    <main className="min-h-screen bg-background">
      {/* SHOP HEADER */}
      <section className="group relative min-h-[480px] overflow-hidden border-b border-border lg:min-h-[500px]">
        <motion.div
          className="absolute inset-0"
          initial={shouldReduceMotion ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <Image
            src="/images/banners/collection.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center] lg:object-center"
          />
        </motion.div>

        <motion.div
          className="absolute inset-0 bg-black/40"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        />

        <div className="relative z-10 mx-auto flex min-h-[480px] max-w-[1440px] items-center px-5 py-16 sm:px-8 lg:min-h-[560px] lg:px-12 lg:py-20">
          <motion.div
            className="max-w-2xl text-white"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: shouldReduceMotion ? 0 : 0.15,
              ease: "easeOut",
            }}
          >
            <motion.p
              className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/80"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
            >
              SHOP SHOPPFD
            </motion.p>

            <h1 className="font-serif text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl">
              The Collection
            </h1>

            <motion.p
              className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.3 }}
            >
              Thoughtfully crafted bags designed to become part of your everyday
              story.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* SHOP CONTENT */}
      <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <ShopToolbar
            filters={filters}
            productCount={totalProducts}
            onChange={setFilters}
            onOpenFilters={() => setMobileFiltersOpen(true)}
          />
        </motion.div>

        <div className="mt-8 flex gap-10 lg:mt-10">
          {/* DESKTOP FILTERS */}
          <motion.aside
            className="hidden w-[230px] shrink-0 lg:block xl:w-[250px]"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <ShopFilters
              filters={filters}
              onChange={setFilters}
              onReset={resetFilters}
            />
          </motion.aside>

          {/* PRODUCTS */}
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              {isPending ? (
                <motion.div
                  key="loading"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProductGridSkeleton />
                </motion.div>
              ) : isError ? (
                <motion.div
                  key="error"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductError
                    onRetry={() => window.location.reload()}
                  />
                </motion.div>
              ) : products.length > 0 ? (
                <motion.div
                  key="products"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* FETCHING INDICATOR */}
                  <AnimatePresence>
                    {isFetching && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-4 overflow-hidden text-right text-xs text-muted-foreground"
                      >
                        Updating products...
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div
                    key={`${filters.search}-${filters.categoryId}-${filters.colorId}-${filters.sort}-${filters.page}`}
                    className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-3"
                    variants={productGridVariants}
                    initial={shouldReduceMotion ? false : "hidden"}
                    animate="visible"
                  >
                    {products.map((product) => (
                      <motion.div
                        key={product.id}
                        variants={
                          shouldReduceMotion
                            ? undefined
                            : productItemVariants
                        }
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <EmptyProducts onReset={resetFilters} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* MOBILE FILTER DRAWER */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* BACKDROP */}
            <motion.button
              type="button"
              aria-label="Close filters"
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-black/30"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* DRAWER */}
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Shop filters"
              className="absolute right-0 top-0 h-full w-[min(88vw,380px)] overflow-y-auto bg-card px-6 py-8 shadow-xl"
              initial={
                shouldReduceMotion ? false : { x: "100%" }
              }
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                ease: "easeOut",
              }}
            >
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-serif text-3xl">Filters</h2>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="text-2xl"
                  aria-label="Close filters"
                >
                  ×
                </button>
              </div>

              <ShopFilters
                filters={filters}
                onChange={setFilters}
                onReset={resetFilters}
              />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

// PRODUCT SKELETON
function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <div className="aspect-[4/5] animate-pulse bg-muted" />

          <div className="mt-4 h-4 w-3/4 animate-pulse bg-muted" />

          <div className="mt-2 h-4 w-1/3 animate-pulse bg-muted" />
        </motion.div>
      ))}
    </div>
  );
}

// API ERROR
function ProductError({ onRetry }: { onRetry: () => void }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[400px] flex-col items-center justify-center border border-border bg-card px-6 text-center"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        Something went wrong
      </p>

      <h2 className="mt-4 font-serif text-3xl">
        We could not load the collection
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        Please try again. If the problem continues, check your connection and
        try again later.
      </p>

      <motion.button
        type="button"
        onClick={onRetry}
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        className="mt-6 border border-foreground bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90"
      >
        Try again
      </motion.button>
    </motion.div>
  );
}

// EMPTY PRODUCTS
function EmptyProducts({ onReset }: { onReset: () => void }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[400px] flex-col items-center justify-center border border-border bg-card px-6 text-center"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        Nothing found
      </p>

      <h2 className="mt-4 font-serif text-3xl">
        No bags match your filters
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        Try changing your search or removing one of the filters to explore the
        full collection.
      </p>

      <motion.button
        type="button"
        onClick={onReset}
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        className="mt-6 border border-foreground bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90"
      >
        Clear all filters
      </motion.button>
    </motion.div>
  );
}