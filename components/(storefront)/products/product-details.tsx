"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from "lucide-react";

import { PublicProductDetails } from "@/lib/query/products/product-types";
import { useAddToCart } from "@/lib/query/cart/cart-queries";

type ProductDetailsProps = {
  product: PublicProductDetails;
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

const staggerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const shouldReduceMotion = useReducedMotion();

  // ADD TO CART MUTATION
  const addToCartMutation = useAddToCart();

  // SORT IMAGES
  const sortedImages = useMemo(() => {
    return [...product.images].sort(
      (a, b) => a.position - b.position,
    );
  }, [product.images]);

  // PRIMARY IMAGE
  const primaryImage =
    sortedImages.find((image) => image.isPrimary) ??
    sortedImages[0] ??
    null;

  // SELECTED IMAGE
  const [selectedImageId, setSelectedImageId] = useState<string>(
    primaryImage?.id ?? "",
  );

  // SELECTED COLOR VARIANT
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id ?? "",
  );

  // QUANTITY
  const [quantity, setQuantity] = useState(1);

  // WISHLIST
  const [isWishlisted, setIsWishlisted] = useState(false);

  // CURRENT IMAGE
  const selectedImage =
    sortedImages.find((image) => image.id === selectedImageId) ??
    primaryImage;

  // CURRENT VARIANT
  const selectedVariant =
    product.variants.find(
      (variant) => variant.id === selectedVariantId,
    ) ?? product.variants[0];

  // AVAILABLE STOCK
  const availableStock = selectedVariant?.availableStock ?? 0;

  // PRICE
  const price = Number(product.price);

  const compareAtPrice =
    product.compareAtPrice !== null
      ? Number(product.compareAtPrice)
      : null;

  // DISCOUNT
  const hasDiscount =
    compareAtPrice !== null && compareAtPrice > price;

  const discountPercentage = hasDiscount
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0;

  // RATING
  const averageRating = Number(product.averageRating);

  // ADD TO CART STATE
  const isAddingToCart = addToCartMutation.isPending;

  // QUANTITY CONTROLS
  function decreaseQuantity() {
    setQuantity((current) => Math.max(current - 1, 1));
  }

  function increaseQuantity() {
    if (availableStock <= 0) {
      return;
    }

    setQuantity((current) =>
      Math.min(current + 1, availableStock),
    );
  }

  // IMAGE NAVIGATION
  function showPreviousImage() {
    if (sortedImages.length <= 1) {
      return;
    }

    const currentIndex = sortedImages.findIndex(
      (image) => image.id === selectedImageId,
    );

    const safeCurrentIndex = currentIndex === -1 ? 0 : currentIndex;

    const previousIndex =
      safeCurrentIndex <= 0
        ? sortedImages.length - 1
        : safeCurrentIndex - 1;

    setSelectedImageId(sortedImages[previousIndex].id);
  }

  function showNextImage() {
    if (sortedImages.length <= 1) {
      return;
    }

    const currentIndex = sortedImages.findIndex(
      (image) => image.id === selectedImageId,
    );

    const safeCurrentIndex = currentIndex === -1 ? 0 : currentIndex;

    const nextIndex =
      safeCurrentIndex >= sortedImages.length - 1
        ? 0
        : safeCurrentIndex + 1;

    setSelectedImageId(sortedImages[nextIndex].id);
  }

  // ADD TO CART
  function handleAddToCart() {
    if (!selectedVariant) {
      return;
    }

    if (availableStock <= 0) {
      return;
    }

    if (quantity > availableStock) {
      return;
    }

    addToCartMutation.mutate({
      productId: product.id,
      variantId: selectedVariant.id,
      quantity,
    });
  }

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.15 },
        variants: fadeUpVariants,
      };

  return (
    <div className="bg-background">
      {/* PRODUCT */}
      <section className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        {/* BREADCRUMB */}
        <motion.div
          className="mb-8 flex items-center gap-2 text-xs text-muted-foreground sm:mb-10"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          <Link
            href="/shop"
            className="transition-colors hover:text-foreground"
          >
            Shop
          </Link>

          <span>/</span>

          <span className="text-foreground">{product.name}</span>
        </motion.div>

        {/* MAIN PRODUCT GRID */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)] lg:gap-16 xl:gap-20">
          {/* PRODUCT GALLERY */}
          <motion.div
            className="min-w-0"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className="grid gap-4 lg:grid-cols-[88px_minmax(0,1fr)]">
              {/* THUMBNAILS */}
              <div className="order-2 flex gap-3 overflow-x-auto lg:order-1 lg:flex-col">
                {sortedImages.map((image, index) => {
                  const isSelected = image.id === selectedImageId;

                  return (
                    <motion.button
                      key={image.id}
                      type="button"
                      onClick={() => setSelectedImageId(image.id)}
                      aria-label={`View product image ${index + 1}`}
                      aria-pressed={isSelected}
                      whileHover={
                        shouldReduceMotion ? undefined : { scale: 1.035 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.97 }
                      }
                      className={`relative size-20 shrink-0 overflow-hidden border transition sm:size-24 lg:size-[76px] ${
                        isSelected
                          ? "border-foreground"
                          : "border-border hover:border-foreground/50"
                      }`}
                    >
                      <Image
                        src={image.url}
                        alt={`${product.name} image ${index + 1}`}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </motion.button>
                  );
                })}
              </div>

              {/* MAIN IMAGE */}
              <div className="order-1 lg:order-2">
                <div className="group relative aspect-[4/5] overflow-hidden bg-[#f3eee8]">
                  <AnimatePresence mode="wait" initial={false}>
                    {selectedImage ? (
                      <motion.div
                        key={selectedImage.id}
                        className="absolute inset-0"
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, scale: 1.025 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { opacity: 0, scale: 0.99 }
                        }
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <Image
                          src={selectedImage.url}
                          alt={product.name}
                          fill
                          priority
                          sizes="(max-width: 1023px) 100vw, 65vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="no-product-image"
                        className="flex h-full w-full items-center justify-center text-sm text-[#756a60]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        No product image
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* BADGES */}
                  <motion.div
                    className="absolute left-4 top-4 flex flex-col gap-2"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    {product.isNewArrival && (
                      <span className="bg-[#211b17] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.15em] text-white">
                        New
                      </span>
                    )}

                    {hasDiscount && (
                      <span className="bg-[#e85d22] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.15em] text-white">
                        -{discountPercentage}%
                      </span>
                    )}
                  </motion.div>

                  {/* IMAGE ARROWS */}
                  {sortedImages.length > 1 && (
                    <>
                      <motion.button
                        type="button"
                        onClick={showPreviousImage}
                        aria-label="Previous image"
                        whileHover={
                          shouldReduceMotion ? undefined : { scale: 1.08 }
                        }
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.94 }
                        }
                        className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#211b17] shadow-sm transition hover:bg-white lg:opacity-0 lg:group-hover:opacity-100"
                      >
                        <ChevronLeft
                          className="size-5"
                          strokeWidth={1.5}
                        />
                      </motion.button>

                      <motion.button
                        type="button"
                        onClick={showNextImage}
                        aria-label="Next image"
                        whileHover={
                          shouldReduceMotion ? undefined : { scale: 1.08 }
                        }
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.94 }
                        }
                        className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#211b17] shadow-sm transition hover:bg-white lg:opacity-0 lg:group-hover:opacity-100"
                      >
                        <ChevronRight
                          className="size-5"
                          strokeWidth={1.5}
                        />
                      </motion.button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* PRODUCT INFORMATION */}
          <motion.div
            className="flex flex-col lg:pt-2"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }}
          >
            {/* LABEL */}
            <div className="flex items-center gap-3">
              {product.isBestSeller && (
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Best Seller
                </span>
              )}

              {product.isFeatured && !product.isBestSeller && (
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Featured
                </span>
              )}
            </div>

            {/* PRODUCT NAME */}
            <motion.h1
              className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-[#211b17] sm:text-5xl lg:text-6xl"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              {product.name}
            </motion.h1>

            {/* RATING */}
            <div className="mt-5 flex items-center gap-3">
              <div
                className="flex items-center gap-1"
                aria-label={`${averageRating.toFixed(1)} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className={`size-4 ${
                      index < Math.round(averageRating)
                        ? "fill-[#e85d22] text-[#e85d22]"
                        : "fill-transparent text-border"
                    }`}
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              <span className="text-sm font-medium text-[#211b17]">
                {averageRating.toFixed(1)}
              </span>

              <span className="text-sm text-[#756a60]">
                ({product.ratingCount} reviews)
              </span>
            </div>

            {/* PRICE */}
            <motion.div
              key={`${price}-${compareAtPrice}`}
              className="mt-7 flex flex-wrap items-baseline gap-3"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <span className="text-2xl font-semibold tracking-tight text-[#211b17] sm:text-3xl">
                ₦{price.toLocaleString("en-NG")}
              </span>

              {hasDiscount && (
                <>
                  <span className="text-sm text-[#8b8178] line-through">
                    ₦{compareAtPrice!.toLocaleString("en-NG")}
                  </span>

                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#e85d22]">
                    Save {discountPercentage}%
                  </span>
                </>
              )}
            </motion.div>

            {/* DESCRIPTION */}
            <p className="mt-7 max-w-xl text-sm leading-7 text-[#756a60] sm:text-base">
              {product.description}
            </p>

            <div className="my-8 border-t border-border" />

            {/* COLOR */}
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#211b17]">
                    Color
                  </p>

                  <p className="mt-1 text-sm text-[#756a60]">
                    {selectedVariant?.color.name ?? "Unavailable"}
                  </p>
                </div>

                {selectedVariant && (
                  <span className="text-xs text-[#756a60]">
                    SKU: {selectedVariant.sku}
                  </span>
                )}
              </div>

              <motion.div
                className="mt-4 flex flex-wrap gap-3"
                variants={staggerVariants}
                initial={shouldReduceMotion ? false : "hidden"}
                animate="visible"
              >
                {product.variants.map((variant) => {
                  const isSelected = variant.id === selectedVariantId;
                  const isOutOfStock = !variant.inStock;

                  return (
                    <motion.button
                      key={variant.id}
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => {
                        setSelectedVariantId(variant.id);
                        setQuantity(1);
                      }}
                      variants={shouldReduceMotion ? undefined : fadeUpVariants}
                      whileHover={
                        shouldReduceMotion || isOutOfStock
                          ? undefined
                          : { y: -2 }
                      }
                      whileTap={
                        shouldReduceMotion || isOutOfStock
                          ? undefined
                          : { scale: 0.97 }
                      }
                      className={`group flex items-center gap-2.5 border px-3 py-2.5 transition ${
                        isSelected
                          ? "border-foreground"
                          : "border-border hover:border-foreground/60"
                      } ${
                        isOutOfStock
                          ? "cursor-not-allowed opacity-40"
                          : ""
                      }`}
                    >
                      <span
                        className={`size-5 rounded-full border border-black/10 ${
                          isSelected
                            ? "ring-2 ring-foreground ring-offset-2"
                            : ""
                        }`}
                        style={{
                          backgroundColor:
                            variant.color.hexCode ?? "#e5e5e5",
                        }}
                      />

                      <span className="text-xs font-medium text-[#211b17]">
                        {variant.color.name}
                      </span>
                    </motion.button>
                  );
                })}
              </motion.div>
            </div>

            {/* STOCK */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${selectedVariantId}-${availableStock}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? undefined : { opacity: 0, y: -5 }
                }
                transition={{ duration: 0.2 }}
                className="mt-6"
              >
                {availableStock > 0 ? (
                  <p className="text-sm text-[#756a60]">
                    <span className="font-medium text-[#211b17]">
                      {availableStock}
                    </span>{" "}
                    available in {selectedVariant?.color.name}
                  </p>
                ) : (
                  <p className="text-sm font-medium text-[#e85d22]">
                    This color is currently out of stock.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            {/* QUANTITY */}
            <div className="mt-7 flex flex-col gap-3">
              <div className="flex h-14 w-full items-center justify-between border border-border sm:w-[145px]">
                <motion.button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1 || isAddingToCart}
                  aria-label="Decrease quantity"
                  whileHover={
                    shouldReduceMotion ? undefined : { backgroundColor: "#f3eee8" }
                  }
                  whileTap={
                    shouldReduceMotion ? undefined : { scale: 0.92 }
                  }
                  className="flex size-14 shrink-0 items-center justify-center text-[#211b17] transition disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Minus className="size-4" strokeWidth={1.5} />
                </motion.button>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={quantity}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion ? undefined : { opacity: 0, y: -5 }
                    }
                    transition={{ duration: 0.15 }}
                    className="text-sm font-medium text-[#211b17]"
                  >
                    {quantity}
                  </motion.span>
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={
                    availableStock <= 0 ||
                    quantity >= availableStock ||
                    isAddingToCart
                  }
                  aria-label="Increase quantity"
                  whileHover={
                    shouldReduceMotion ? undefined : { backgroundColor: "#f3eee8" }
                  }
                  whileTap={
                    shouldReduceMotion ? undefined : { scale: 0.92 }
                  }
                  className="flex size-14 shrink-0 items-center justify-center text-[#211b17] transition disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </motion.button>
              </div>

              {/* ADD TO CART */}
              <motion.button
                type="button"
                onClick={handleAddToCart}
                disabled={
                  !selectedVariant ||
                  availableStock <= 0 ||
                  isAddingToCart
                }
                whileHover={
                  shouldReduceMotion ||
                  !selectedVariant ||
                  availableStock <= 0 ||
                  isAddingToCart
                    ? undefined
                    : { y: -2 }
                }
                whileTap={
                  shouldReduceMotion ||
                  !selectedVariant ||
                  availableStock <= 0 ||
                  isAddingToCart
                    ? undefined
                    : { scale: 0.99 }
                }
                className="flex h-14 w-full items-center justify-center gap-3 bg-[#211b17] px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#e85d22] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag className="size-5" strokeWidth={1.5} />

                {isAddingToCart
                  ? "Adding..."
                  : availableStock > 0
                    ? "Add to cart"
                    : "Out of stock"}
              </motion.button>
            </div>

            {/* WISHLIST */}
            <motion.button
              type="button"
              onClick={() => setIsWishlisted((current) => !current)}
              whileHover={shouldReduceMotion ? undefined : { y: -1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
              className="mt-3 flex h-14 w-full items-center justify-center gap-2 border border-border px-6 text-sm font-semibold uppercase tracking-[0.12em] text-[#211b17] transition hover:border-foreground sm:h-12"
            >
              <motion.span
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: isWishlisted ? [1, 1.2, 1] : 1 }
                }
                transition={{ duration: 0.3 }}
                className="inline-flex"
              >
                <Heart
                  className={
                    isWishlisted
                      ? "size-5 fill-[#e85d22] text-[#e85d22]"
                      : "size-5"
                  }
                  strokeWidth={1.5}
                />
              </motion.span>

              {isWishlisted ? "Saved to wishlist" : "Add to wishlist"}
            </motion.button>

            {/* PRODUCT INFO */}
            <motion.div
              className="mt-8 border-t border-border"
              variants={staggerVariants}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.div
                variants={shouldReduceMotion ? undefined : fadeUpVariants}
                className="flex items-center justify-between border-b border-border py-4"
              >
                <span className="text-xs uppercase tracking-[0.12em] text-[#756a60]">
                  Product
                </span>

                <span className="text-sm font-medium text-[#211b17]">
                  {product.name}
                </span>
              </motion.div>

              <motion.div
                variants={shouldReduceMotion ? undefined : fadeUpVariants}
                className="flex items-center justify-between border-b border-border py-4"
              >
                <span className="text-xs uppercase tracking-[0.12em] text-[#756a60]">
                  Sold
                </span>

                <span className="text-sm font-medium text-[#211b17]">
                  {product.soldCount} units
                </span>
              </motion.div>

              <motion.div
                variants={shouldReduceMotion ? undefined : fadeUpVariants}
                className="flex items-center justify-between py-4"
              >
                <span className="text-xs uppercase tracking-[0.12em] text-[#756a60]">
                  Colors
                </span>

                <span className="text-sm font-medium text-[#211b17]">
                  {product.variants.length}
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PRODUCT DESCRIPTION */}
      <motion.section
        className="border-t border-border"
        {...reveal}
      >
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                About the product
              </p>
            </div>

            <div className="max-w-3xl">
              <h2 className="font-serif text-3xl tracking-tight text-[#211b17] sm:text-4xl">
                Designed for everyday living.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#756a60] sm:text-base sm:leading-8">
                {product.description}
              </p>

              <p className="mt-4 text-sm leading-7 text-[#756a60] sm:text-base sm:leading-8">
                Thoughtfully designed with a balance of practicality and
                refined style, this piece is made to move naturally through
                your everyday routine.
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}