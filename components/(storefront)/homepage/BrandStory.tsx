
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export function BrandStory() {
  const shouldReduceMotion = useReducedMotion();

  const contentVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.14,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const fadeUp = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 22,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      aria-labelledby="brand-story-heading"
      className="relative isolate overflow-hidden bg-[#211b17]"
    >
      {/* BACKGROUND IMAGE + OVERLAYS */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0"
          initial={{
            scale: shouldReduceMotion ? 1 : 1.07,
          }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.8,
            ease: "easeOut",
          }}
        >
          <Image
            src="/images/banners/story-banner.png"
            alt="Woman carrying a SHOPPFD handcrafted bag"
            fill
            sizes="100vw"
            className="object-cover object-[30%_center] sm:object-[25%_center] lg:object-left"
          />
        </motion.div>

        {/* MOBILE DARK GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#211b17] from-[35%] via-[#211b17]/30 to-[#211b17]/10 lg:hidden" />

        {/* DESKTOP DARK GRADIENT */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#211b17]/10 via-[#211b17]/30 via-[55%] to-[#211b17] lg:block" />
      </div>

      {/* CONTENT */}
      <div className="relative mx-auto flex min-h-[500px] max-w-360 items-end px-4 py-10 sm:min-h-[540px] sm:px-6 sm:py-12 lg:min-h-[460px] lg:items-center lg:px-10 lg:py-16">
        <motion.div
          className="w-full max-w-[440px] lg:ml-auto lg:mr-[12%] lg:max-w-[460px]"
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* EYEBROW */}
          <motion.div
            variants={fadeUp}
            className="mb-3 flex items-center gap-3 sm:mb-4"
          >
            <span className="h-px w-6 bg-[#e85d22] sm:w-8" />

            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e85d22] sm:text-xs sm:tracking-[0.25em]">
              SHOPPFD
            </p>
          </motion.div>

          {/* HEADING */}
          <motion.h2
            id="brand-story-heading"
            variants={fadeUp}
            className="font-serif text-[32px] font-medium leading-[1.08] tracking-[-0.025em] text-[#faf7f1] sm:text-[38px] lg:text-[44px]"
          >
            More Than Just Bags
            <br />
            <span className="italic text-[#e85d22]">
              It&apos;s a Story
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm leading-relaxed text-[#f0e7dc] sm:mt-5 sm:text-[15px] lg:text-base"
          >
            SHOPPFD is an artisan brand built on passion, creativity and a
            love for handmade craftsmanship. We believe every bag should make
            you feel confident, beautiful and uniquely you.
          </motion.p>

          {/* CTA */}
          <motion.div variants={fadeUp} className="mt-6 sm:mt-7">
            <motion.div
              className="inline-flex"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <Link
                href="/about"
                className="group inline-flex min-h-11 items-center gap-3 border border-[#faf7f1]/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#faf7f1] transition-colors duration-300 hover:border-[#e85d22] hover:bg-[#e85d22] sm:px-6 sm:py-3.5 sm:text-[13px]"
              >
                <span>Learn More</span>

                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
