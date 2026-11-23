"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#211b17] text-white">
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[680px] lg:grid-cols-2">
        <div className="flex items-center px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <motion.div
            className="max-w-xl"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.14,
                },
              },
            }}
          >
            <motion.p
              variants={reveal}
              className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#e85d22]"
            >
              Our story
            </motion.p>

            <motion.h1
              variants={reveal}
              className="font-serif text-5xl leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            >
              More than a bag.
              <br />
              A story worth carrying.
            </motion.h1>

            <motion.p
              variants={reveal}
              className="mt-7 max-w-lg text-sm leading-7 text-white/70 sm:text-base sm:leading-8"
            >
              We started with a simple idea: everyday essentials should feel
              considered, beautiful, and made to become part of your story.
            </motion.p>

            <motion.div variants={reveal} className="mt-9 inline-block">
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href="/shop"
                  className="inline-flex h-12 items-center justify-center bg-white px-7 text-xs font-semibold uppercase tracking-[0.15em] text-[#211b17] transition-colors duration-300 hover:bg-[#e85d22] hover:text-white"
                >
                  Explore the collection
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="relative min-h-[480px] overflow-hidden lg:min-h-full"
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            scale: shouldReduceMotion ? 1 : 1.04,
          }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 1.1, ease: "easeOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: shouldReduceMotion ? 1 : 1.08 }}
            animate={{ scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.5,
              ease: "easeOut",
            }}
          >
            <Image
              src="/images/banners/about1.png"
              alt="Our collection"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}