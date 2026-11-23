
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export function StorefrontHero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 14,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.45,
        ease: "easeOut" as const,
      },
    },
  };

  const contentContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#f4e3d0]">
      {/* BACKGROUND IMAGE — VISIBLE FROM THE FIRST FRAME */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/heroimage.png"
          alt="SHOPPFD handcrafted bag"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[76%_center] sm:object-[72%_center] lg:object-center"
        />

        {/* MOBILE OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent lg:hidden" />

        {/* DESKTOP OVERLAY */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#f4e3d0]/85 via-[#f4e3d0]/25 to-transparent lg:block" />

        {/* BOTTOM FADE */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent lg:from-[#faf7f1]/35" />
      </div>

      {/* CONTENT */}
      <div className="relative mx-auto flex min-h-155 max-w-360 items-start px-5 pt-30 pb-16 sm:min-h-162 sm:px-8 sm:pt-24 md:min-h-170 md:pt-28 lg:min-h-162 lg:items-center lg:px-10 lg:py-24">
        <motion.div
          className="relative z-10 w-full max-w-[340px] sm:max-w-[450px] md:max-w-[500px] lg:max-w-[590px]"
          variants={contentContainer}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
        >
          {/* EYEBROW */}
          <motion.div
            variants={fadeUp}
            className="mb-4 flex items-center gap-3 sm:mb-5 lg:mb-5"
          >
            <span className="h-px w-6 bg-[#e85d22] sm:w-8 lg:w-9" />

            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white sm:text-xs sm:tracking-[0.3em] lg:text-[12px] lg:tracking-[0.32em] lg:text-[#6d5141]">
              Handcrafted Bags
            </p>
          </motion.div>

          {/* HEADING */}
          <motion.h1
            variants={fadeUp}
            className="max-w-[340px] font-serif text-[48px] font-medium leading-[0.96] tracking-[-0.035em] text-[#faf7f1] sm:max-w-[470px] sm:text-[56px] md:text-[68px] lg:max-w-[580px] lg:text-[105px] lg:leading-[0.9] lg:tracking-[-0.025em] lg:text-[#211b17]"
          >
            Timeless Bags
            <br />
            for Every{" "}
            <span className="relative inline-block italic text-[#e85d22]">
              You
            </span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-[310px] text-sm leading-[1.7] text-white/95 sm:mt-6 sm:max-w-[420px] sm:text-[15px] md:text-base lg:mt-7 lg:max-w-[600px] lg:text-base lg:text-[#413a36]"
          >
            At SHOPPFD, we create beautifully crafted bags that blend style,
            functionality and tradition. Each piece is thoughtfully designed to
            tell a story — yours.
          </motion.p>

          {/* CTA */}
          <motion.div
            variants={fadeUp}
            className="mt-6 sm:mt-7 lg:mt-8"
          >
            <motion.div
              className="inline-flex"
              whileHover={
                shouldReduceMotion ? undefined : { y: -2 }
              }
              whileTap={
                shouldReduceMotion ? undefined : { scale: 0.98 }
              }
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <Link
                href="/shop"
                className="group inline-flex min-h-11 items-center gap-3 bg-[#e85d22] px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-white shadow-sm transition-colors duration-300 hover:bg-[#c94e1c] hover:shadow-lg sm:px-6 sm:py-3.5 sm:text-[13px]"
              >
                <span>Shop Collection</span>

                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* MOBILE DECORATIVE ACCENT */}
      <motion.div
        aria-hidden="true"
        initial={
          shouldReduceMotion ? false : { opacity: 0, y: 8 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.4,
          delay: shouldReduceMotion ? 0 : 0.35,
          ease: "easeOut",
        }}
        className="pointer-events-none absolute right-10 top-[72%] flex -rotate-[8deg] items-center gap-1.5 font-serif text-[18px] italic leading-[0.9] text-white/95 sm:right-10 sm:text-[22px] lg:hidden"
      >
        <Sparkles className="size-4 shrink-0" strokeWidth={1.6} />

        <span>
          <span className="block">Handmade</span>
          <span className="block">with love ♡</span>
        </span>
      </motion.div>

      {/* DESKTOP DECORATIVE ACCENT */}
      <motion.div
        aria-hidden="true"
        initial={
          shouldReduceMotion ? false : { opacity: 0, y: 8 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.45,
          delay: shouldReduceMotion ? 0 : 0.4,
          ease: "easeOut",
        }}
        className="pointer-events-none absolute right-[40%] top-[30%] hidden -rotate-[7deg] items-center gap-3 font-serif text-[30px] italic leading-[0.9] text-[#e85d22]/90 lg:flex"
      >
        <Sparkles className="size-7 shrink-0" strokeWidth={1.4} />

        <span>
          <span className="block">Handmade</span>
          <span className="block">with love ♡</span>
        </span>
      </motion.div>
    </section>
  );
}
